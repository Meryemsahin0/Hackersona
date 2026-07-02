from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import json
import base64
import requests
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont
import os
from dotenv import load_dotenv

# .env dosyasını yüklüyoruz
load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# .env içerisinden değişkenleri çekiyoruz
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_MODEL = os.getenv("GROQ_MODEL", "llama3-70b-8192")
HUGGINGFACE_API_KEY = os.getenv("HUGGINGFACE_API_KEY", "")

class AvatarRequest(BaseModel):
    name: str
    answers: list  # Frontend'den gelen cevap dizisi: ["A", "C", "B", "E", "A"]

@app.post("/api/generate-avatar")
async def generate_avatar(data: AvatarRequest):
    try:
        # ── 1. ETAP: GROQ API İLE KİŞİLİK ANALİZİ ──
        if not GROQ_API_KEY:
            raise HTTPException(status_code=500, detail="Groq API Key bulunamadı.")
            
        answers_str = ", ".join(data.answers)
        
        system_prompt = (
            "Sen bir siber güvenlik analitiği yapay zekasısın. Kullanıcının siber test şıklarına göre karakter testi yaparsın. "
            "Sadece sana verilen formattaki JSON nesnesiyle yanıt vermen zorunludur. Ekstra hiçbir metin ekleme."
        )
        
        user_prompt = f"""
        Kullanıcı 5 siber güvenlik sorusuna şu şıkları seçerek yanıt verdi: [{answers_str}].
        Bu kombinasyona dayanarak kullanıcının siber güvenlik karakterini analiz et.
        
        Şıkların genel eğilimleri:
        A: Offensive Security Specialist (Kırmızı Takım / Ofansif)
        B: Cloud Security Architect (Bulut Güvenliği)
        C: Blue Team Defender (Mavi Takım / Defansif)
        D: Threat Hunter (Siber Tehdit Avcısı)
        E: DevSecOps Engineer (Güvenli Yazılım Geliştirici)
        
        Bana tam olarak şu JSON şemasında yanıt dön, asla dışına çıkma ve markdown (```json) içine alma:
        {{
            "persona": "Belirlenen Karakter Tipi",
            "color": "#HEX_KODU" (Karaktere uygun neon siber renk örn: #ff3e3e, #00ff96, #00a8ff),
            "image_prompt": "Hugging Face için İngilizce cyber punk tarzda hacker görsel üretim promptu. Örn: 'cyberpunk hacker, neon lighting, digital avatar portrait, green accents, highly detailed, futuristic'"
        }}
        """

        groq_url = "[https://api.groq.com/openai/v1/chat/completions](https://api.groq.com/openai/v1/chat/completions)"
        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
        groq_payload = {
            "model": GROQ_MODEL,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            "temperature": 0.3
        }
        
        groq_response = requests.post(groq_url, json=groq_payload, headers=headers)
        groq_data = groq_response.json()
        
        # Groq'tan gelen JSON string'ini python sözlüğüne çeviriyoruz
        ai_content = groq_data["choices"][0]["message"]["content"].strip()
        ai_result = json.loads(ai_content)
        
        persona = ai_result.get("persona", "Cyber Specialist")
        theme_color = ai_result.get("color", "#00ff96")
        image_prompt = ai_result.get("image_prompt", "cyberpunk hacker avatar, neon glow, vector art")

        # ── 2. ETAP: HUGGING FACE İLE GÖRSEL ÜRETİMİ ──
        # Ücretsiz ve kararlı modellerden birini (örn: FLUX veya Stable Diffusion) tetikliyoruz
        hf_url = "[https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell](https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell)"
        hf_headers = {"Authorization": f"Bearer {HUGGINGFACE_API_KEY}"}
        
        hf_response = requests.post(hf_url, headers=hf_headers, json={"inputs": image_prompt})
        
        if hf_response.status_code == 200:
            # Hugging Face'ten gelen ham görsel verisini açıyoruz
            base_image = Image.open(BytesIO(hf_response.content)).convert("RGB")
            # Görseli kart boyutuna (600x600) indirgiyoruz/ölçekliyoruz
            base_image = base_image.resize((600, 600))
        else:
            # Hugging Face yoğun veya hatalıysa arka planı boş siyah matris yapıyoruz (Fallback)
            base_image = Image.new("RGB", (600, 600), color="#08090a")

        # ── 3. ETAP: PILLOW İLE KART METİNLERİNİ VE ÇERÇEVEYİ BASMA ──
        draw = ImageDraw.Draw(base_image)
        
        # Siber Grafik Arayüz Çizgileri
        draw.rectangle([15, 15, 585, 585], outline=theme_color, width=3)
        
        # Yarı saydam bir metin alanı şeridi oluşturmak (Görsel üstünde okunurluğu artırmak için)
        overlay = Image.new('RGBA', (600, 600), (0,0,0,0))
        overlay_draw = ImageDraw.Draw(overlay)
        # Alt ve üst kısma hafif koyu şerit atalım
        overlay_draw.rectangle([15, 40, 585, 150], fill=(0, 0, 0, 180))
        overlay_draw.rectangle([15, 480, 585, 585], fill=(0, 0, 0, 200))
        
        # Katmanları birleştiriyoruz
        base_image = Image.alpha_composite(base_image.convert('RGBA'), overlay).convert('RGB')
        draw = ImageDraw.Draw(base_image) # Yeniden draw objesi alıyoruz

        # Fontları yükle
        font = ImageFont.load_default()
        
        # Metinsel verileri yerleştirme
        draw.text((40, 55), "HACKERSONA // LABS IDENTITY VERIFIED", fill="#6b7280", font=font)
        draw.text((40, 85), f"ROLE: {persona.upper()}", fill=theme_color, font=font)
        draw.text((40, 115), f"OPERATIVE: {data.name.upper()}", fill="#ffffff", font=font)
        
        # Alt Siber Süslemeler ve Barkod Simülasyonu
        for i in range(40, 560, 20):
            if (i // 20) % 2 == 0:
                draw.line([(i, 510), (i+12, 510)], fill=theme_color, width=10)
                
        draw.text((40, 545), "STATUS: ELITE OPERATOR // ACCESS GRANTED", fill=theme_color, font=font)

        # ── 4. ETAP: FRONTEND'E BASE64 GÖNDERME ──
        buffered = BytesIO()
        base_image.save(buffered, format="JPEG")
        img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")
        
        return {
            "success": True,
            "persona": persona,
            "image_base64": f"data:image/jpeg;base64,{img_str}"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))