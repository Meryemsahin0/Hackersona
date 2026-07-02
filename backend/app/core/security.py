"""
Hackersona – Security Katmanı
=============================================
SORUMLULUK:
    - CORS (Cross-Origin Resource Sharing) güvenliğini denetler.
    - Rate Limiting (İstek Sınırlama) mekanizması ile API'yi suistimallere karşı korur.
    - Girdilerin temizliğini ve siber güvenlik zafiyeti barındırmadığını (XSS/SQLi filtreleri) doğrular.
"""

from __future__ import annotations
import time
import re
import logging
from fastapi import Request, HTTPException, status
from app.core.config import get_settings

log = logging.getLogger(__name__)
settings = get_settings()

# ── RATE LIMITING BELLEĞİ (Basit In-Memory Cache) ───────────────────────────
# Üretim (Production) ortamında burası Redis ile değiştirilebilir.
# IP bazlı istek zaman damgalarını tutar.
_RATE_LIMIT_STORE: dict[str, list[float]] = {}

# ── ZARARLI İÇERİK FİLTRESİ (Anti-Exploit / Anti-XSS) ────────────────────────
# Kullanıcı adında veya istek parametrelerinde sızma girişimi taraması yapar.
_SUSPICIOUS_PATTERNS = re.compile(
    r"(<script|javascript:|onerror=|onload=|union.*select|\"|'|--|/\*|\*/|\b(exec|drop|insert|delete)\b)",
    re.IGNORECASE
)


def verify_rate_limit(request: Request, max_requests: int = 20, window_seconds: int = 60) -> None:
    """
    IP bazlı basit bir Rate Limiter (İstek Sınırlayıcı).
    Varsayılan: 60 saniyede en fazla 20 isteğe izin verilir.
    """
    client_ip = request.client.host if request.client else "unknown_agent"
    now = time.time()
    
    # IP'ye ait geçmiş istekleri temizle (Zaman penceresinin dışındakileri sil)
    if client_ip not in _RATE_LIMIT_STORE:
        _RATE_LIMIT_STORE[client_ip] = []
        
    # Sadece son 'window_seconds' içindeki istekleri tut
    _RATE_LIMIT_STORE[client_ip] = [
        t for t in _RATE_LIMIT_STORE[client_ip] if now - t < window_seconds
    ]
    
    # Sınır aşımı kontrolü
    if len(_RATE_LIMIT_STORE[client_ip]) >= max_requests:
        log.warning("Rate limit aşıldı! Engellenen IP: %s", client_ip)
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Çok fazla istek gönderdiniz. Lütfen siber devrelerin dinlenmesi için biraz bekleyin."
        )
        
    # Mevcut isteği kaydet
    _RATE_LIMIT_STORE[client_ip].append(now)


def validate_secure_input(text: str, field_name: str = "input") -> str:
    """
    Gelen string verileri XSS, SQL Injection ve genel exploit karakterlerine karşı tarar.
    Temiz ise veriyi döner, şüpheli ise HTTPException fırlatır.
    """
    if not text:
        return text
        
    if _SUSPICIOUS_PATTERNS.search(text):
        log.error("Güvenlik ihlali tespit edildi! Alan: %s, İçerik: %s", field_name, text)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Geçersiz karakter veya siber saldırı kalıbı tespit edildi: {field_name}"
        )
        
    return text.strip()


def sanitize_user_id(user_id: str) -> str:
    """
    User ID'nin sadece alfanumerik ve güvenli karakterlerden (- veya _) oluştuğunu doğrular.
    """
    # Örn: meryem_dev, agent-007 gibi güvenli formatlar
    if not re.match(r"^[a-zA-Z0-9_\-]+$", user_id):
        log.error("Şüpheli User ID formatı engellendi: %s", user_id)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Kullanıcı kimliği (User ID) sadece harf, rakam, alt çizgi (_) ve çizgi (-) içerebilir."
        )
    return user_id