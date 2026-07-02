import React, { useState } from 'react';

const QUESTIONS = [
  {
    id: 1,
    question: "1. Bir sistemde kritik bir açık bulduğunuzda ilk refleksiniz ne olur?",
    options: [
      { key: "A", text: "Doğrudan exploit kodunu yazar, sisteme sızıp yetki yükseltmeye (privilege escalation) çalışırım." },
      { key: "B", text: "Açığın bulut mimarisindeki ve IAM rollerindeki sızıntı alanlarını haritalandırırım." },
      { key: "C", text: "WAF ve SIEM loglarında bu açığın iz bırakıp bırakmadığını, defans hattını kontrol ederim." },
      { key: "D", text: "Açığın arka planındaki log mekanizmalarını inceleyip tehdit aktörlerinin bunu önceden kullanıp kullanmadığını araştırırım." },
      { key: "E", text: "CI/CD süreçlerine geri döner, bu açığın kod hattında (pipeline) neden yakalanamadığını analiz ederim." }
    ]
  },
  {
    id: 2,
    question: "2. Çalışmaktan en çok keyif aldığınız siber güvenlik alanı veya katmanı hangisidir?",
    options: [
      { key: "A", text: "Web uygulama sızma testleri, SQL enjeksiyonları ve tersine mühendislik." },
      { key: "B", text: "AWS/Azure altyapıları, Zero Trust mimarileri ve güvenli API proxy sistemleri." },
      { key: "C", text: "SOC operasyonları, log analizi, firewall kuralları ve ağ trafiği izleme." },
      { key: "D", text: "Gelişmiş kalıcı tehdit (APT) analizi, zararlı yazılım analizi ve OSINT." },
      { key: "E", text: "Güvenli kod geliştirme, Docker/Kubernetes sıkılaştırma ve otomasyon araçları." }
    ]
  },
  {
    id: 3,
    question: "3. Bir siber saldırı ihbarı aldığınızda odaklanacağınız ilk veri kaynağı nedir?",
    options: [
      { key: "A", text: "Hedef sistemdeki zafiyet tarama sonuçları ve exploit edilebilecek açık portlar." },
      { key: "B", text: "Bulut konsolundaki etkinlik logları (CloudTrail vb.) ve ağ erişim kontrol listeleri." },
      { key: "C", text: "Merkezi SIEM platformuna düşen alarm sinyalleri ve canlı sistem logları." },
      { key: "D", text: "Uzak sunuculardaki bellek (memory) dökümleri ve şüpheli process hareketleri." },
      { key: "E", text: "Kod deposundaki (GitHub/GitLab) son commit'ler ve webhook tetiklenmeleri." }
    ]
  },
  {
    id: 4,
    question: "4. Geliştirmek veya kullanmak istediğiniz siber güvenlik aracı aşağıdakilerden hangisine daha yakın?",
    options: [
      { key: "A", text: "Otomatik zafiyet sömüren veya LLM scanner mantığıyla çalışan bir ofansif araç." },
      { key: "B", text: "Mikro hizmetleri ve ağ trafiğini uçtan uca koruyan bir Zero Trust güvenlik proxy'si." },
      { key: "C", text: "Ağdaki anomalileri yapay zeka ile tespit eden bir IPS/IDS kural motoru." },
      { key: "D", text: "Tehdit istihbaratı verilerini toplayıp korelasyon yapan bir OSINT botu." },
      { key: "E", text: "Kod kütüphanelerindeki bağımlılıkları otomatik tarayıp güncelleyen bir SAST/DAST aracı." }
    ]
  },
  {
    id: 5,
    question: "5. Size göre bir sistemin en zayıf halkası neresidir?",
    options: [
      { key: "A", text: "Girdi denetimi yapılmayan parametreler; sıkı sızma testleriyle sürekli dövülmelidir." },
      { key: "B", text: "Yanlış yapılandırılmış bulut izinleri; katı IAM politikaları ve segmentasyonla çözülmelidir." },
      { key: "C", text: "Yetersiz izleme ve görünürlük; 7/24 aktif SOC ve proaktif izleme ile çözülmelidir." },
      { key: "D", text: "Gözden kaçan gelişmiş tehdit izleri; derinlemesine olay müdahalesi (IR) ile çözülmelidir." },
      { key: "E", text: "Geliştirme aşamasındaki dikkatsizlikler; güvenli kod pratiklerini yazılım döngüsüne entegre ederek çözülmelidir." }
    ]
  }
];

const PERSONA_DETAILS = {
  A: {
    title: "Offensive Specialist",
    color: "#ff3e3e",
    bgGradient: "from-red-950/50 to-black",
    shadow: "shadow-red-500/20",
    desc: "Sistem sınırlarını zorlayan, zafiyetleri istismar etmede usta, görünmez bir siber suikastçı.",
    stats: { ATT: 98, DEF: 45, CLD: 50, SEC: 92 },
    type: "STRIKER"
  },
  B: {
    title: "Cloud Architect",
    color: "#00a8ff",
    bgGradient: "from-blue-950/50 to-black",
    shadow: "shadow-blue-500/20",
    desc: "Bulut altyapılarını siber bir kale gibi ören, Zero Trust mimarisinin mutlak koruyucusu.",
    stats: { ATT: 60, DEF: 88, CLD: 99, SEC: 90 },
    type: "TACTICIAN"
  },
  C: {
    title: "Blue Team Defender",
    color: "#00ff96",
    bgGradient: "from-emerald-950/50 to-black",
    shadow: "shadow-emerald-500/20",
    desc: "Anomalileri anında koklayan, ağ trafiğine aşılmaz dijital duvarlar ören defans lideri.",
    stats: { ATT: 40, DEF: 99, CLD: 75, SEC: 95 },
    type: "WARDEN"
  },
  D: {
    title: "Threat Hunter",
    color: "#f59e0b",
    bgGradient: "from-amber-950/50 to-black",
    shadow: "shadow-amber-500/20",
    desc: "Gizli malware izlerinin ve APT aktörlerinin peşine düşen keskin gözlü siber dedektif.",
    stats: { ATT: 85, DEF: 80, CLD: 65, SEC: 94 },
    type: "HUNTER"
  },
  E: {
    title: "DevSecOps Engineer",
    color: "#a855f7",
    bgGradient: "from-purple-950/50 to-black",
    shadow: "shadow-purple-500/20",
    desc: "Güvenliği yazılım hattının tam kalbine entegre eden, otomasyon dehası siber mühendis.",
    stats: { ATT: 70, DEF: 85, CLD: 88, SEC: 96 },
    type: "ENGINEER"
  }
};

// Unisex Siber Savaşçı Kask/Silüet SVG Motoru
const CyberWarriorAvatar = ({ color }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full p-2" style={{ filter: `drop-shadow(0 0 8px ${color}50)` }}>
    {/* Siber Kapüşon / Arka Zırh */}
    <path d="M25 90 C25 50, 30 20, 50 15 C70 20, 75 50, 75 90 Z" fill="#111318" stroke="#1f2937" strokeWidth="1" />
    <path d="M28 90 C28 55, 33 25, 50 20 C67 25, 72 55, 72 90 Z" fill="#161920" />
    
    {/* Androjen Yüz / Maske Tabanı */}
    <path d="M35 45 C35 35, 65 35, 65 45 C65 65, 58 78, 50 82 C42 78, 35 65, 35 45 Z" fill="#090a0f" stroke={color} strokeWidth="1.5" />
    
    {/* Fütüristik Neon Vizör (Göz Alanı - Tamamen Unisex) */}
    <path d="M38 46 L62 46 L58 56 L42 56 Z" fill={`${color}20`} stroke={color} strokeWidth="2" strokeLinejoin="round" />
    {/* Parlayan Vizör Çizgisi */}
    <line x1="40" y1="51" x2="60" y2="51" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
    
    {/* Çene ve Yanak Siber Sibernetik Detayları */}
    <path d="M42 68 L45 74 L55 74 L58 68" fill="none" stroke={color} strokeWidth="1" opacity="0.7" />
    <line x1="50" y1="74" x2="50" y2="82" stroke={color} strokeWidth="1.2" />
    
    {/* Alın Siber İşareti */}
    <polygon points="48,28 52,28 50,34" fill={color} />
  </svg>
);

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isFinished, setIsFinished] = useState(false);
  const [userName, setUserName] = useState("😈");
  const [finalPersona, setFinalPersona] = useState(null);

  const handleOptionSelect = (selectedKey) => {
    const updatedAnswers = [...answers, selectedKey];
    setAnswers(updatedAnswers);

    if (currentQuestionIndex + 1 < QUESTIONS.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
      updatedAnswers.forEach(ans => counts[ans]++);
      
      let maxKey = "A";
      let maxCount = -1;
      
      Object.keys(counts).forEach(key => {
        if (counts[key] > maxCount) {
          maxCount = counts[key];
          maxKey = key;
        } else if (counts[key] === maxCount) {
          if (selectedKey === key || selectedKey === maxKey) {
            maxKey = selectedKey;
          }
        }
      });

      setFinalPersona(PERSONA_DETAILS[maxKey]);
      setIsFinished(true);
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="relative w-full min-h-screen bg-[#050608] text-gray-450 font-mono flex justify-center items-center py-10 px-4 select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>

      <div className="bg-[#0a0c10] border border-gray-900 rounded-2xl p-6 max-w-[620px] w-full relative z-10 shadow-2xl">
        
        <div className="text-center mb-6">
          <h1 className="text-xl md:text-2xl font-black text-white tracking-[4px]">ZERIOTH MATRIX</h1>
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">
            {isFinished ? "KİMLİK KARTI AKTİF" : `KATMAN: ${currentQuestionIndex + 1} / ${QUESTIONS.length}`}
          </p>
        </div>

        {!isFinished ? (
          <div className="bg-black/40 border border-gray-900 rounded-xl p-5 animate-fadeIn">
            <h2 className="text-white text-sm md:text-base font-bold mb-4 leading-relaxed">{currentQuestion.question}</h2>
            <div className="flex flex-col gap-3">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => handleOptionSelect(opt.key)}
                  className="w-full text-left bg-[#0d0f14] border border-gray-900 hover:border-gray-700 text-gray-400 hover:text-white p-3.5 rounded-xl transition-all duration-200 flex items-start gap-3 cursor-pointer group"
                >
                  <span className="bg-[#141720] border border-gray-800 group-hover:bg-gray-800 px-2.5 py-0.5 rounded text-xs font-bold text-gray-300">
                    {opt.key}
                  </span>
                  <span className="text-sm font-sans flex-1 leading-normal">{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* 🔥 FUTBOLCU / SAVAŞÇI KARTI TASARIMI (ANINDA KART) 🔥 */
          <div className="flex flex-col items-center gap-6 animate-fadeIn">
            
            <div className="w-full max-w-[300px]">
              <label className="text-[9px] text-gray-500 block mb-1 uppercase tracking-wider text-center">Operasyonel Kod Adı:</label>
              <input 
                type="text" 
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-black border border-gray-900 text-center text-sm py-2 rounded-xl text-white font-sans focus:border-gray-700 outline-none uppercase tracking-widest"
                placeholder="Kod adı..."
              />
            </div>

            {/* SAVAŞÇI KARTI */}
            <div 
              className={`w-[300px] h-[440px] bg-gradient-to-b ${finalPersona.bgGradient} border-2 rounded-[20px] relative p-4 flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300 ${finalPersona.shadow}`}
              style={{ borderColor: finalPersona.color }}
            >
              {/* Parlayan Üst Bar */}
              <div className="flex justify-between items-start border-b border-gray-900 pb-2">
                <div>
                  <div className="text-2xl font-black text-white tracking-tighter">98</div>
                  <div className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-black/60 border border-gray-900" style={{ color: finalPersona.color }}>
                    {finalPersona.type}
                  </div>
                </div>
                <div className="text-[9px] font-bold text-gray-600 tracking-widest uppercase">
                  SEC_LEVEL_5
                </div>
              </div>

              {/* Orta Kısım: Yeni İnsansı Savaşçı Portresi */}
              <div className="w-36 h-36 mx-auto relative my-2 bg-black/40 rounded-full border border-gray-900 flex justify-center items-center">
                {/* Arka Plan Matris Çizgi Efekti */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 rounded-full overflow-hidden">
                  <div className="w-full h-[2px] bg-white/20 absolute top-1/2 left-0 animate-pulse"></div>
                </div>
                <CyberWarriorAvatar color={finalPersona.color} />
              </div>

              {/* İsim ve Rol Alanı */}
              <div className="text-center">
                <h3 className="text-white text-base font-black uppercase tracking-wider font-sans m-0">
                  {userName || "ANONYMOUS"}
                </h3>
                <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5 inline-block px-3 py-0.5 rounded-full bg-black border border-gray-900" style={{ color: finalPersona.color }}>
                  {finalPersona.title}
                </span>
              </div>

              {/* Alt Kısım: Yetenek Puanları (Stats) */}
              <div className="bg-black/70 border border-gray-900 rounded-xl p-2.5 grid grid-cols-4 text-center gap-1">
                <div>
                  <div className="text-xs font-black text-white">{finalPersona.stats.ATT}</div>
                  <div className="text-[8px] text-gray-500 font-bold">ATT</div>
                </div>
                <div>
                  <div className="text-xs font-black text-white">{finalPersona.stats.DEF}</div>
                  <div className="text-[8px] text-gray-500 font-bold">DEF</div>
                </div>
                <div>
                  <div className="text-xs font-black text-white">{finalPersona.stats.CLD}</div>
                  <div className="text-[8px] text-gray-500 font-bold">CLD</div>
                </div>
                <div>
                  <div className="text-xs font-black text-white">{finalPersona.stats.SEC}</div>
                  <div className="text-[8px] text-gray-500 font-bold">SEC</div>
                </div>
              </div>
            </div>

            {/* Yapay Zeka Özeti */}
            <div className="bg-[#0c0e12] border border-gray-900 rounded-xl p-4 text-center max-w-[420px] w-full">
              <span className="text-gray-500 text-[9px] block uppercase tracking-widest mb-1">Stratejik Profil Analizi</span>
              <p className="text-xs font-sans text-gray-400 leading-relaxed m-0">
                {finalPersona.desc}
              </p>
            </div>

            <button 
              onClick={() => { setIsFinished(false); setCurrentQuestionIndex(0); setAnswers([]); }}
              className="text-[10px] text-gray-600 hover:text-white underline cursor-pointer bg-transparent border-0"
            >
              Yeniden Analiz Et
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;