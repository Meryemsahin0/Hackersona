import logging
from pathlib import Path
from PIL import Image, ImageDraw

log = logging.getLogger(__name__)

def compose_avatar(archetype: str, level: int, aura: str) -> Path:
    """AI başarısız olursa GORAŞ estetiğinde geometrik 1-bit bir yedek avatar çizer."""
    from app.core.config import settings
    
    settings.avatar_archetypes_dir.mkdir(parents=True, exist_ok=True)
    out_path = settings.avatar_archetypes_dir / f"{archetype}__{level}__{aura}.png"
    
    if out_path.exists():
        return out_path

    log.warning("Görsel oluşturulamadı, Fallback Compositor 1-bit çizim yapıyor: %s", out_path.name)
    
    # 512x512 Beyaz Arka Plan (GORAŞ Tarzı)
    img = Image.new("1", (512, 512), 1) 
    draw = ImageDraw.Draw(img)
    
    # Mistik Siber Geometriler Çiz (1-bit Siyah)
    draw.rectangle([64, 64, 448, 448], outline=0, width=4)
    draw.ellipse([128, 128, 384, 384], outline=0, width=2)
    draw.line([0, 0, 512, 512], fill=0, width=1)
    draw.line([512, 0, 0, 512], fill=0, width=1)
    
    # Detay yazıları
    draw.text((200, 20), f"// {archetype.upper()}", fill=0)
    draw.text((220, 470), f"LVL 0{level} // {aura.upper()}", fill=0)
    
    img.save(out_path, "PNG")
    return out_path