import os
from pathlib import Path
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Hackersona"
    app_env: str = "development"
    debug: bool = True
    
    # ── CORS İzinleri İçin Eklenen Güvenlik Satırı ──
    cors_origins: str = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173")
    
    groq_api_key: str = os.getenv("GROQ_API_KEY", "")
    groq_model: str = os.getenv("GROQ_MODEL", "llama3-70b-8192")
    
    image_backend: str = os.getenv("IMAGE_BACKEND", "huggingface")
    huggingface_api_key: str = os.getenv("HUGGINGFACE_API_KEY", "")
    avatar_archetypes_dir: Path = Path(os.getenv("AVATAR_ARCHETYPES_DIR", "app/assets/archetypes"))

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()

def get_settings():
    return settings