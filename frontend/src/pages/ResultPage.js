import React from 'react';
import { ShieldAlert, RefreshCw, Download, Globe } from 'lucide-react';

export default function ResultPage({ result, onRestart }) {
  return (
    <div className="min-h-screen bg-goras-bg text-goras-text font-mono flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-4xl border-2 border-white shadow-hud p-6 bg-goras-surface grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        
        <div className="absolute -top-3 left-4 bg-goras-bg px-2 text-xs text-white font-bold tracking-widest">
          // DECODING_COMPLETE //
        </div>

        {/* SOL TARAF: 1-Bit AI Karakter Görseli */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-neutral-700 p-4 bg-black relative group">
          <div className="absolute top-2 right-2 bg-goras-surface border border-neutral-800 px-2 py-0.5 text-[9px] text-goras-glitch animate-pulse">
            LIVE_RENDER
          </div>
          
          <img 
            src={result.avatar_url} 
            alt="Hackersona AI Avatar" 
            className="w-full aspect-square object-cover filter contrast-200 border border-neutral-800"
            onError={(e) => {
              // Eğer resim yüklenemezse veya backend hatası olursa kırık link görünmesin
              e.target.src = "https://via.placeholder.com/512/050505/ffffff?text=[GORAŞ_ARCHAEOLOGY_ERROR]";
            }}
          />
          
          <div className="w-full mt-3 text-center text-xs text-goras-muted select-all">
            Link: {result.avatar_url}
          </div>
        </div>

        {/* SAĞ TARAF: Siber Metrikler ve Künye */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <div className="text-sm text-goras-muted tracking-wider">// ARKETİP SINIFI //</div>
            <div className="text-4xl font-black tracking-tighter uppercase text-white my-1 border-b-2 border-white pb-2 animate-pulse">
              {result.archetype || "SHADOW"}
            </div>
            
            {/* Metrik Gridleri */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="border border-neutral-800 p-3 bg-black">
                <div className="text-[10px] text-goras-muted">GÜVENLİK YETKİSİ</div>
                <div className="text-xl font-bold mt-1 text-white">LVL 0{result.level || 1}</div>
              </div>
              <div className="border border-neutral-800 p-3 bg-black">
                <div className="text-[10px] text-goras-muted">DİJİTAL AURA ÖZÜ</div>
                <div className="text-xl font-bold mt-1 uppercase text-goras-glitch">{result.aura || "GLITCH"}</div>
              </div>
            </div>

            <div className="mt-6 text-xs text-goras-muted leading-relaxed border-l-2 border-neutral-600 pl-3">
              Siber analiz motoru sinyallerini doğruladı. Bu profil, antik dijital kalıntılar altındaki GORAŞ ağlarında operasyon yürütebilecek üst düzey yetkinliğe sahiptir. Kimliğini gizli tut.
            </div>
          </div>

          {/* Aksiyon Butonları */}
          <div className="space-y-3 pt-4 border-t border-neutral-800">
            <a 
              href={result.avatar_url} 
              target="_blank" 
              rel="noreferrer"
              className="w-full bg-white text-black p-3 font-bold text-center flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" /> AVATARI DİSKE KAYDET (.PNG)
            </a>
            
            <button 
              onClick={onRestart}
              className="w-full border border-neutral-700 hover:border-white p-3 font-bold text-center flex items-center justify-center gap-2 transition-all bg-black"
            >
              <RefreshCw className="w-4 h-4" /> YENİ ANALİZ BAŞLAT
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}