import logging
from pathlib import Path
from dataclasses import dataclass
from app.core.prompt_manager import build_image_prompt
from app.core.image_generator import generate_and_save
from app.core.compositor import compose_avatar

log = logging.getLogger(__name__)

@dataclass
class PipelineResult:
    png_path: str
    cached: bool
    source: str

async def run_avatar_pipeline(archetype: str, level: int, aura: str) -> PipelineResult:
    from app.core.config import settings
    avatar_key = f"{archetype}__{level}__{aura}"
    cached_path = settings.avatar_archetypes_dir / f"{avatar_key}.png"
    
    # ── ADIM 1: Önbellek (Cache) Kontrolü ──
    if cached_path.exists():
        log.info("Kombinasyon bulundu, Önbellekten çekiliyor: %s", avatar_key)
        return PipelineResult(png_path=str(cached_path), cached=True, source="local_cache")
        
    # ── ADIM 2: Groq ile Prompt Üretimi (Mimar) ──
    try:
        image_prompt = build_image_prompt(archetype, level, aura)
        
        # ── ADIM 3: Hugging Face ile Görsel Üretimi (Ressam) ──
        png_path = await generate_and_save(image_prompt)
        return PipelineResult(png_path=str(png_path), cached=False, source="huggingface_api")
        
    except Exception as exc:
        log.error("Pipeline kırıldı, Fallback Compositor devreye giriyor: %s", exc)
        # ── ADIM 4: Hata Durumunda Yedek Mekanizma ──
        png_path = compose_avatar(archetype, level, aura)
        return PipelineResult(png_path=str(png_path), cached=False, source="fallback_compositor")