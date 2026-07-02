import React, { useState, useEffect } from 'react';
import { apiService } from './services/api';
import './styles/global.css'; 

function App() {
  const [currentStage, setCurrentStage] = useState(1);
  const [roomName, setRoomName] = useState("Yükleniyor...");
  const [questText, setQuestText] = useState("Kadim sunucu odasıyla senkronizasyon kuruluyor...");
  const [flagInput, setFlagInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isFinished, setIsFinished] = useState(false);
  const [userName, setUserName] = useState("");
  const [avatarImage, setAvatarImage] = useState(null);

  useEffect(() => {
    if (!isFinished) {
      apiService.getQuest(currentStage)
        .then(data => {
          setRoomName(data.room);
          setQuestText(data.quest);
        })
        .catch(() => {
          setQuestText("Uzak sunucu mühürlerine erişilemedi.");
        });
    }
  }, [currentStage, isFinished]);

  const handleFlagSubmit = async () => {
    if (!flagInput.trim()) {
      setFeedback("⚠️ Boş rün girdisi gönderilemez.");
      return;
    }
    try {
      const data = await apiService.checkFlag(currentStage, flagInput);
      if (data.correct) {
        setFeedback(data.message);
        setFlagInput("");
        if (data.isFinished) {
          setTimeout(() => setIsFinished(true), 1200);
        } else {
          setTimeout(() => {
            setFeedback("");
            setCurrentStage(prev => prev + 1);
          }, 1200);
        }
      } else {
        setFeedback(data.message);
      }
    } catch {
      setFeedback("❌ Doğrulama hattında ağ hatası.");
    }
  };

  const handleAvatarGenerate = async () => {
    if (!userName.trim()) {
      alert("Lütfen kadim adınızı girin.");
      return;
    }
    try {
      const data = await apiService.generateAvatar(userName);
      if (data.success) {
        setAvatarImage(data.image_base64);
      }
    } catch {
      alert("Avatar üretim motoru hata verdi.");
    }
  };

  const shareOnLinkedIn = () => {
    const text = `Bosna Piramitleri (Visoko) Siber Güvenlik Labirentini başarıyla tamamlayarak 'Siber Tehdit Avcısı' kadim kimliğimi deşifre ettim! 🛡️⚡`;
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}&summary=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0b0c0e] text-[#d1d5db] font-mono overflow-x-hidden flex justify-center items-center py-10 px-4 select-none">
      {/* CRT Gölgelendirme Efekti */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-10" 
        style={{ background: 'radial-gradient(circle at 30% 80%, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.6) 70%)' }}
      ></div>

      {/* Goraş Taş Tablet Yapısı */}
      <div className="bg-gradient-to-br from-[#1c1e22] to-[#131518] border border-white/5 rounded shadow-2xl p-10 max-w-[650px] w-full text-center relative border-b-[3px] border-[#111316] z-20">
        
        <h1 className="font-serif text-3xl md:text-4xl font-black text-[#8c8f94] tracking-[6px] m-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" style={{ fontFamily: "'Cinzel Decorative', serif" }}>
          {isFinished ? "VISOKO KAŞİFİ" : "BOSNA PİRAMİTLERİ"}
        </h1>
        <div className="text-xs text-[#9ca3af] tracking-[2px] mt-2 mb-8 opacity-80">
          {isFinished ? "Gizem çözüldü, dijital mührünüz basıldı." : "Ravne Tünelleri'ndeki Siber Tehditleri Deşifre Et."}
        </div>

        {/* Dönen Parlayan Rün Çemberi */}
        <div className="relative w-40 h-40 mx-auto mb-8 flex justify-center items-center">
          <div className="absolute w-full h-full rounded-full border-2 border-dashed border-[#00ff96]/20 shadow-[0_0_20px_rgba(0,255,150,0.05),_inset_0_0_20px_rgba(138,43,226,0.05)] animate-[spin_25s_linear_infinite]"></div>
          <div className="w-[90px] h-[90px] bg-[radial-gradient(circle,_rgba(138,43,226,0.15)_0%,_transparent_70%)] rounded-full flex justify-center items-center border border-[#00ff96]/40 shadow-[0_0_15px_rgba(0,255,150,0.15)] text-[#00ff96] text-3xl animate-pulse">
            {isFinished ? "❖" : "▲"}
          </div>
        </div>

        <div className="text-xs text-[#e08282]/40 tracking-[4px] mb-6">ᚠᚾᚱᛦᛒᛁᚴᚾᛏᚱᚠᚴᛦᚱᚠᚾᚱᛦ</div>

        {/* OYUN ALANI */}
        {!isFinished ? (
          <div className="bg-black/20 border border-white/5 rounded p-5 mb-5 text-left">
            <div className="text-sm"><span className="text-[#6b7280]">[BÖLGE]:</span> <span className="text-[#00ff96]">{roomName}</span></div>
            <p className="mt-3 text-sm leading-relaxed text-[#a3a7af]">{questText}</p>
            <input 
              type="text" 
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              className="bg-[#0d0f12] border border-white/10 text-[#00ff96] p-3 w-full rounded mt-3 outline-none focus:border-[#00ff96] focus:shadow-[0_0_10px_rgba(0,255,150,0.2)]"
              placeholder="bosna{runes}..."
            />
            <button onClick={handleFlagSubmit} className="bg-gradient-to-r from-[#131518] to-[#1c1e22] border border-[#00ff96]/40 text-[#00ff96] font-bold tracking-[2px] py-3.5 px-5 w-full rounded mt-4 cursor-pointer hover:bg-[#00ff96] hover:text-[#0d0f12] hover:shadow-[0_0_15px_rgba(0,255,150,0.4)] transition-all duration-300">
              RÜNÜ DOĞRULA
            </button>
            {feedback && <div className="mt-4 text-sm font-bold text-center">{feedback}</div>}
          </div>
        ) : (
          /* BAŞARI VE AVATAR ALANI */
          <div className="text-center">
            <p className="text-[#00ff96] text-base font-bold tracking-wider">✓ TÜM SİBER KİLİTLER KIRILDI!</p>
            <p className="text-xs text-[#9ca3af] my-4 leading-relaxed">Mistik kimliğinizi LinkedIn ağında deşifre etmek için adınızı yazıp özel AI Kaşif Avatarınızı generate edin:</p>
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="bg-[#0d0f12] border border-white/10 text-white p-3 w-full rounded mb-4 text-center tracking-[2px] outline-none focus:border-[#00ff96]"
              placeholder="ADINIZ SOYADINIZ"
            />
            <button onClick={handleAvatarGenerate} className="bg-gradient-to-r from-[#131518] to-[#1c1e22] border border-[#00ff96]/40 text-[#00ff96] font-bold tracking-[2px] py-3.5 px-5 w-full rounded cursor-pointer hover:bg-[#00ff96] hover:text-[#0d0f12] transition-all duration-300">
              KADİM AVATARI OLUŞTUR
            </button>

            {avatarImage && (
              <div className="mt-6 flex flex-col items-center animate-fadeIn">
                <img src={avatarImage} alt="Visoko Cyber Avatar" className="border border-white/5 rounded max-w-full h-auto" />
                <button onClick={shareOnLinkedIn} className="bg-[#0077b5] border border-[#00aaee] text-white font-bold tracking-wide py-3.5 px-5 w-full rounded mt-4 cursor-pointer hover:opacity-90 transition-opacity">
                  LINKEDIN'DE KİMLİĞİ DEŞİFRE ET
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;