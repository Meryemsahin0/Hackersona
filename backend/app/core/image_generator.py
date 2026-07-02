import httpx
import logging
import asyncio
from pathlib import Path
from app.core.config import settings
from app.core.prompt_manager import ImagePrompt

log = logging.getLogger(__name__)

class ImageGenerationError(Exception): """API hatası"""

def _output_path(prompt: ImagePrompt) -> Path:
    settings.avatar_archetypes_dir.mkdir(parents=True, exist_ok=True)
    return settings.avatar_archetypes_dir / f"{prompt.archetype}__{prompt.level}__{prompt.aura}.png"

async def generate_and_save(prompt: ImagePrompt, max_retries: int = 3) -> Path:
    out_path = _output_path(prompt)
    
    API_URL = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0"
    headers = {"Authorization": f"Bearer {settings.huggingface_api_key}"}
    payload = {
        "inputs": prompt.positive,
        "parameters": {"negative_prompt": prompt.negative}
    }

    log.info("Hugging Face üzerinden görsel çiziliyor: %s", out_path.name)

    for attempt in range(1, max_retries + 1):
        try:
            async with httpx.AsyncClient(timeout=120.0) as client:
                response = await client.post(API_URL, headers=headers, json=payload)
            
            if response.status_code == 200:
                out_path.write_bytes(response.content)
                return out_path
            else:
                raise ImageGenerationError(f"HF Status {response.status_code}: {response.text}")
                
        except Exception as exc:
            if attempt < max_retries:
                wait = 2 ** attempt
                log.warning("Hugging Face meşgul. Deneme %d/%d başarısız. %ds bekleniyor... Hata: %s", attempt, max_retries, wait, exc)
                await asyncio.sleep(wait)
            else:
                log.error("Hugging Face API tüm denemelerde başarısız oldu.")
                raise ImageGenerationError("Görsel üretim robotları şu an çevrimdışı.") from exc
    return out_path