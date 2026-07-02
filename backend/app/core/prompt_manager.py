import json
import re
import logging
from dataclasses import dataclass
from groq import Groq
from app.core.config import settings

log = logging.getLogger(__name__)

@dataclass(frozen=True)
class ImagePrompt:
    positive: str
    negative: str
    archetype: str
    level: int
    aura: str

_client = None

def _get_groq():
    global _client
    if _client is None:
        _client = Groq(api_key=settings.groq_api_key)
    return _client

_STYLE_TAGS = "Strictly 1-bit black and white ink sketch, hand-drawn digital archaeology art, ultra high contrast, clean solid lines, plain isolated pure white background, no gray shading, no gradients, retro cyberpunk occult style."
_NEGATIVE_BASE = "photorealistic, color, 3d, render, gradients, gray shadows, shading, blurry, text, watermark, bad anatomy, deformed"

def build_image_prompt(archetype: str, level: int, aura: str) -> ImagePrompt:
    client = _get_groq()
    
    system_prompt = (
        "You are the Lead Visual Architect for GORAŞ Cyber-Occult Digital Archaeology lab. "
        "Your task is to output a JSON object containing a highly detailed descriptive prompt for an image generator. "
        "The output MUST strictly be valid JSON format, with two keys: 'positive' and 'negative'.\n\n"
        f"Style Constraints: {_STYLE_TAGS}"
    )

    user_input = (
        f"Generate an artistic character prompt for a hacker avatar with these attributes:\n"
        f"- Archetype/Class: {archetype}\n"
        f"- Security Clearance Level: {level}\n"
        f"- Digital Aura Core: {aura}\n"
        "Describe their stance, clothing integrated with ancient hardware, tech-occult symbols. Keep it descriptive."
    )

    try:
        completion = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_input}
            ],
            model=settings.groq_model,
            temperature=0.4,
            response_format={"type": "json_object"}
        )
        raw = completion.choices[0].message.content
        data = json.loads(raw)
    except Exception as exc:
        log.error("Groq Prompt oluşturulamadı, default'a dönülüyor: %s", exc)
        data = {
            "positive": f"A full body portrait of a {archetype} hacker, level {level} cybernetics, surrounded by a {aura} grid pattern.",
            "negative": _NEGATIVE_BASE
        }

    positive_prompt = f"{data.get('positive', '')}, {_STYLE_TAGS}"
    
    return ImagePrompt(
        positive=positive_prompt,
        negative=data.get("negative", _NEGATIVE_BASE),
        archetype=archetype,
        level=level,
        aura=aura
    )