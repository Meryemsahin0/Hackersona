import React, { useState } from 'react';
import { Terminal, Shield, Cpu, Activity } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    text: "Bir alt ağda şüpheli şifreli bir paket tespit ettin. İlk siber refleksin ne olur?",
    options: [
      { text: "Paketi izole eder, dijital arkeoloji araçlarıyla hex yapısını incelerim.", score: 1 },
      { text: "Hemen WAF kurallarını günceller, tüm trafiği bloklarım.", score: 5 },
      { text: "Paketin kaynağına sızmak için tersine mühendislik başlatırım.", score: 9 }
    ]
  },
  {
    id: 2,
    text: "Siber kimliğini gizlemek ve dijital izini silmek için hangi katmanı seçersin?",
    options: [
      { text: "Karanlık ağda dağıtık, kuantum korumalı bir tünel.", score: 2 },
      { text: "GORAŞ protokollerine uygun geçici proxy zincirleri.", score: 4 },
      { text: "Doğrudan donanım seviyesinde MAC/IP adres manipülasyonu.", score: 8 }
    ]
  },
  {
    id: 3,
    text: "Karşına LLM tabanlı siber korumaya sahip aşılmaz bir yapay zeka duvarı çıktı...",
    options: [
      { text: "Prompt injection ve jailbreak zafiyetlerini denerim.", score: 3 },
      { text: "Bellek taşması (Buffer Overflow) saldırısıyla sistemi kilitlerim.", score: 6 },
      { text: "SQL Injection kalıplarıyla arkadaki veri tabanını sızdırmaya çalışırım.", score: 10 }
    ]
  }
];

export default function QuizPage({ onQuizComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleOptionSelect = (score) => {
    const updatedAnswers = [...answers, score];
    setAnswers(updatedAnswers);

    if (currentQuestionIndex + 1 < QUESTIONS.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Tüm sorular bitti, sonuçları üst bileşene fırlatıyoruz
      onQuizComplete(updatedAnswers);
    }
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progressPercent = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-goras-bg text-goras-text font-mono flex flex-col justify-center items-center p-6 select-none">
      {/* Üst Siber HUD Çerçevesi */}
      <div className="w-full max-w-2xl border-2 border-white p-6 shadow-hud relative bg-goras-surface">
        <div className="absolute -top-3 left-4 bg-goras-bg px-2 text-xs text-goras-glitch font-bold flex items-center gap-1">
          <Terminal className="w-3 h-3 animate-pulse" /> GORAŞ_CYBER_LAB // PHASE_0{currentQuestion.id}
        </div>

        {/* İlerleme Çubuğu */}
        <div className="w-full bg-neutral-800 h-1 mb-6 relative overflow-hidden">
          <div 
            className="bg-white h-full transition-all duration-300 shadow-hud-neon" 
            style={{ width: `${progressPercent || 5}%` }}
          />
        </div>

        {/* Soru Gövdesi */}
        <div className="mb-8 text-lg font-semibold border-b border-neutral-800 pb-4">
          <span className="text-goras-muted"># </span>
          {currentQuestion.text}
        </div>

        {/* Şıklar */}
        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(option.score)}
              className="w-full text-left p-4 border border-neutral-700 hover:border-white hover:bg-white hover:text-black transition-all duration-200 group flex items-center justify-between"
            >
              <span>{option.text}</span>
              <span className="opacity-0 group-hover:opacity-100 font-bold transition-opacity">--&gt;</span>
            </button>
          ))}
        </div>

        {/* HUD Alt Bilgi Çizgisi */}
        <div className="mt-8 flex justify-between text-[10px] text-goras-muted border-t border-neutral-800 pt-3">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> SECURE_CONNECTION</span>
          <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> ENV: KALI_LINUX</span>
          <span className="flex items-center gap-1"><Activity className="w-3 h-3 animate-pulse" /> BUFFER_OK</span>
        </div>
      </div>
    </div>
  );
}