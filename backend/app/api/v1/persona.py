"""
GORAŞ Cyber-Occult Lab – Persona API Router
=============================================
SORUMLULUK:
    Frontend'den gelen quiz cevaplarını alır, analiz eder 
    ve iki aşamalı (Mimar -> Ressam) avatar üretim hattını başlatır.
"""

from __future__ import annotations
import logging
from fastapi import APIRouter, HTTPException, status, Request

from app.core.scoring import compute_persona
from app.core.avatar_pipeline import run_avatar_pipeline
from app.models.schemas import PersonaAnalysisRequest, PersonaResult

log = logging.getLogger(__name__)

# Router tanımı (main.py bunu /api/v1 prefix'i ile bağlayacak)
router = APIRouter(prefix="/persona", tags=["Persona"])

@router.post("/analyze", response_model=PersonaResult, status_code=status.HTTP_200_OK)
async def analyze(payload: PersonaAnalysisRequest, request: Request) -> PersonaResult:
    """
    Siber Giriş Kapısı:
      1. Gelen quiz cevaplarını 'scoring.py' ile hesaplar.
      2. 'avatar_pipeline' (Groq + Hugging Face) motorunu otonom tetikler.
    """
    log.info("Yeni persona analiz isteği alındı. User ID: %s", payload.user_id)
    
    # ── Aşama 1: Puan ve Karakter Hesaplama ──────────────────────────────────
    try:
        score = compute_persona(payload.quiz_answers.answers)
    except Exception as exc:
        log.error("Skor hesaplama motoru başarısız: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_420_METHOD_FAILURE,
            detail="Mistik siber skorlama algoritması yanıt vermedi."
        )

    # ── Aşama 2: İki Aşamalı Yapay Zeka Hattını Çalıştır (Mimar → Ressam) ──
    try:
        result = await run_avatar_pipeline(
            archetype=score.archetype,
            level=score.level,
            aura=score.aura,
        )
        log.info(
            "Avatar pipeline başarıyla tamamlandı -> User: %s | Kombinasyon: %s | Kaynak: %s",
            payload.user_id, result.avatar_key, result.source
        )
    except Exception as exc:
        log.critical("Avatar üretim hattı tamamen çöktü! User: %s, Hata: %s", payload.user_id, exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Görsel üretim robotları siber saldırı altında veya sunucu meşgul."
        )

    # Dış dünyaya açılacak dosya adı ve URL yapısı
    filename = f"{score.archetype}__{score.level}__{score.aura}.png"
    avatar_url = f"http://127.0.0.1:8000/assets/archetypes/{filename}"

    return PersonaResult(
        user_id=payload.user_id,
        archetype=score.archetype,
        level=score.level,
        aura=score.aura,
        avatar_url=avatar_url,
        status="success"
    )