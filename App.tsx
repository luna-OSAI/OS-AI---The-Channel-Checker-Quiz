
import React, { useState, useMemo } from 'react';
import { Channel, ScoreStatus } from './types';
import { QUIZ_SECTIONS, RESULTS_MAP } from './constants';
import { ChevronRight, CheckCircle2, XCircle, ArrowRight, BookOpen, Zap, Shield, Sparkles } from 'lucide-react';

// --- Components ---

/**
 * OS A.I Logo Component
 * Pixel-perfect SVG reproduction of the brand mark:
 * - Blue (#1070e5) squircle frame
 * - Black inner container
 * - Custom tall, condensed 'OS' lettering
 */
const Logo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const dimensions = {
    sm: 'w-10 h-10',
    md: 'w-24 h-24',
    lg: 'w-48 h-48',
  };

  return (
    <div className={`${dimensions[size]} transition-transform hover:scale-105 cursor-default select-none`}>
      <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
        {/* Outer Blue Frame (#1070e5) */}
        <rect width="512" height="512" rx="112" fill="#1070e5" />
        
        {/* Inner Black Box */}
        <rect x="46" y="46" width="420" height="420" rx="78" fill="black" />
        
        {/* 'O' character */}
        <path d="M144 128H214C224 128 232 136 232 146V366C232 376 224 384 214 384H144C134 384 126 376 126 366V146C126 136 134 128 144 128ZM168 172V340H190V172H168Z" fill="white" />
        
        {/* 'S' character */}
        <path d="M280 128H386V172H324V234H364C376 234 386 244 386 256V356C386 371 374 384 358 384H280V340H342V278H302C290 278 280 268 280 256V128Z" fill="white" />
      </svg>
    </div>
  );
};

const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => {
  const progress = (current / total) * 100;
  return (
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-8">
      <div 
        className="h-full bg-[#1070e5] transition-all duration-500 ease-out" 
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

const ScoreRing: React.FC<{ score: number; status: ScoreStatus }> = ({ score, status }) => {
  const color = status === ScoreStatus.HIGH ? '#22C55E' : status === ScoreStatus.MEDIUM ? '#F59E0B' : '#EF4444';
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-40 h-40 md:w-48 md:h-48">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r="45%"
          fill="transparent"
          stroke="#F3F4F6"
          strokeWidth="8"
        />
        <circle
          cx="50%"
          cy="50%"
          r="45%"
          fill="transparent"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-4xl md:text-5xl font-black text-black">{score}%</span>
        <span className="text-xs md:text-sm font-semibold tracking-wider uppercase opacity-60">Success Score</span>
      </div>
    </div>
  );
};

// --- Main App Logic ---

const App: React.FC = () => {
  const [view, setView] = useState<'intro' | 'quiz' | 'results'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const allQuestions = useMemo(() => QUIZ_SECTIONS.flatMap(s => s.questions), []);
  const currentQuestion = allQuestions[currentQuestionIndex];

  const handleAnswer = (val: boolean) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: val }));
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setView('results');
    }
  };

  const finalScore = useMemo(() => {
    const yesCount = Object.values(answers).filter(v => v).length;
    return Math.round((yesCount / allQuestions.length) * 100);
  }, [answers, allQuestions]);

  const scoreStatus = useMemo(() => {
    if (finalScore >= 80) return ScoreStatus.HIGH;
    if (finalScore >= 50) return ScoreStatus.MEDIUM;
    return ScoreStatus.LOW;
  }, [finalScore]);

  const primaryChannel = useMemo(() => {
    const channelScores: Record<string, number> = {
      [Channel.SEO]: 0,
      [Channel.PaidAds]: 0,
      [Channel.ContentMarketing]: 0,
      [Channel.Referrals]: 0,
      [Channel.Partnerships]: 0,
    };

    allQuestions.forEach(q => {
      if (answers[q.id]) {
        q.channels.forEach(ch => {
          channelScores[ch]++;
        });
      }
    });

    const section2Questions = QUIZ_SECTIONS[1].questions;
    const s2WinnerIds = section2Questions.filter(q => answers[q.id]).flatMap(q => q.channels);

    const sortedChannels = Object.entries(channelScores).sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      const aInS2 = s2WinnerIds.includes(a[0] as Channel);
      const bInS2 = s2WinnerIds.includes(b[0] as Channel);
      if (aInS2 && !bInS2) return -1;
      if (!aInS2 && bInS2) return 1;
      return 0;
    });

    return sortedChannels[0][0] as Channel;
  }, [answers, allQuestions]);

  const resultData = RESULTS_MAP[primaryChannel];

  if (view === 'intro') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 md:p-12">
        <div className="max-w-2xl w-full text-center space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex justify-center">
            <Logo size="lg" />
          </div>
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-black text-black leading-[0.9] uppercase tracking-tighter">
              The Channel<br/>Checker Quiz
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-md mx-auto leading-relaxed font-medium">
              Identify your primary growth engine and diagnose the systems holding your business back.
            </p>
          </div>
          <div className="pt-8">
            <button 
              onClick={() => setView('quiz')}
              className="bg-[#1070e5] hover:bg-[#005cc5] text-white text-2xl font-black py-6 px-14 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center gap-4 mx-auto uppercase tracking-wide"
            >
              Start Diagnostic <ChevronRight size={32} strokeWidth={3} />
            </button>
            <p className="mt-8 text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">
              Powered by OS A.I Intelligence
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'quiz') {
    const currentSection = QUIZ_SECTIONS.find(s => s.questions.some(q => q.id === currentQuestion.id));
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start p-4 md:p-12">
        <div className="max-w-xl w-full">
          <ProgressBar current={currentQuestionIndex + 1} total={allQuestions.length} />
          
          <div className="text-center mb-8">
            <span className="text-[#1070e5] font-black uppercase tracking-widest text-xs bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
              {currentSection?.title}
            </span>
            <p className="text-gray-400 font-bold mt-3 text-sm tracking-widest uppercase">
              Question {currentQuestionIndex + 1} of {allQuestions.length}
            </p>
          </div>

          <div key={currentQuestion.id} className="bg-white p-8 md:p-14 rounded-[2.5rem] shadow-2xl shadow-gray-200 border border-white mb-8 animate-in fade-in zoom-in-95 duration-300">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-14 leading-tight">
              {currentQuestion.text}
            </h2>

            <div className="grid grid-cols-2 gap-6">
              <button
                onClick={() => handleAnswer(true)}
                className="group flex flex-col items-center justify-center p-8 bg-white border-2 border-gray-100 hover:border-green-500 rounded-[2rem] transition-all hover:bg-green-50 hover:scale-[1.02]"
              >
                <CheckCircle2 size={56} className="text-gray-200 group-hover:text-green-500 mb-4 transition-colors" />
                <span className="text-2xl font-black uppercase text-gray-400 group-hover:text-green-600">YES</span>
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className="group flex flex-col items-center justify-center p-8 bg-white border-2 border-gray-100 hover:border-red-500 rounded-[2rem] transition-all hover:bg-red-50 hover:scale-[1.02]"
              >
                <XCircle size={56} className="text-gray-200 group-hover:text-red-500 mb-4 transition-colors" />
                <span className="text-2xl font-black uppercase text-gray-400 group-hover:text-red-600">NO</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24 overflow-x-hidden">
      {/* Header Sticky Score */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 p-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Logo size="sm" />
             <div className="flex flex-col">
               <span className="font-black text-xl tracking-tighter uppercase leading-none">OS A.I</span>
               <span className="font-bold text-gray-400 uppercase tracking-widest text-[9px] mt-0.5">Diagnostic Report</span>
             </div>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 px-5 py-2.5 rounded-2xl border border-gray-100">
             <div className={`w-2.5 h-2.5 rounded-full ${scoreStatus === ScoreStatus.HIGH ? 'bg-green-500' : scoreStatus === ScoreStatus.MEDIUM ? 'bg-amber-500' : 'bg-red-500'}`} />
             <span className="font-black text-2xl tracking-tight">{finalScore}% Score</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-16 space-y-16">
        {/* Score Visualisation */}
        <section className="flex flex-col lg:flex-row items-center gap-14 bg-gray-50 p-10 md:p-16 rounded-[3.5rem] border border-gray-100 shadow-sm">
          <ScoreRing score={finalScore} status={scoreStatus} />
          <div className="text-center lg:text-left space-y-6 flex-1">
            <h2 className={`text-5xl font-bold uppercase tracking-tight ${scoreStatus === ScoreStatus.HIGH ? 'text-green-600' : scoreStatus === ScoreStatus.MEDIUM ? 'text-amber-600' : 'text-red-600'}`}>
               {scoreStatus} Maturity
            </h2>
            <p className="text-2xl md:text-3xl text-gray-600 font-medium leading-relaxed">
              {scoreStatus === ScoreStatus.HIGH && "Your systems are in the elite tier. Focus now on aggressive scaling and automation."}
              {scoreStatus === ScoreStatus.MEDIUM && "You have a solid pulse, but your conversion pipeline has major leaks that need plugging."}
              {scoreStatus === ScoreStatus.LOW && "Major hidden growth opportunities are ready to be unlocked with the right systems."}
            </p>
          </div>
        </section>

        {/* Identity Section */}
        <section className="text-center space-y-8 py-8">
           <div className="inline-block bg-blue-50 text-[#1070e5] px-6 py-2 rounded-full font-semibold uppercase tracking-widest text-sm mb-4">
              Your Primary Identity
           </div>
           <h2 className="text-6xl md:text-8xl font-black uppercase text-black leading-none tracking-tighter">
             {resultData.identity}
           </h2>
           <p className="text-3xl md:text-4xl font-bold text-[#1070e5] italic leading-tight max-w-2xl mx-auto">
             "{resultData.headline}"
           </p>
        </section>

        <div className="grid md:grid-cols-2 gap-10">
           {/* Insight Card */}
           <div className="bg-white border-2 border-gray-50 p-10 rounded-[3rem] space-y-6 shadow-xl shadow-gray-100/50">
              <div className="flex items-center gap-4 text-[#1070e5]">
                 <div className="bg-blue-50 p-3 rounded-2xl"><Sparkles size={28} /></div>
                 <h3 className="font-semibold uppercase tracking-widest text-lg">Identity Insight</h3>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed font-medium">{resultData.insight}</p>
           </div>

           {/* Problem Card */}
           <div className="bg-white border-2 border-gray-50 p-10 rounded-[3rem] space-y-6 shadow-xl shadow-gray-100/50">
              <div className="flex items-center gap-4 text-red-500">
                 <div className="bg-red-50 p-3 rounded-2xl"><Shield size={28} /></div>
                 <h3 className="font-semibold uppercase tracking-widest text-lg">Hidden Problem</h3>
              </div>
              <p className="text-xl text-gray-700 leading-relaxed font-medium">{resultData.hiddenProblem}</p>
           </div>
        </div>

        {/* Quick Win & AI Integration */}
        <div className="grid md:grid-cols-2 gap-10">
           <div className="bg-blue-50 p-10 rounded-[3rem] space-y-6 border border-blue-100">
              <div className="flex items-center gap-4 text-[#0047AB]">
                 <div className="bg-white p-3 rounded-2xl shadow-sm"><Zap size={28} fill="currentColor" /></div>
                 <h4 className="font-semibold uppercase tracking-widest text-lg text-blue-900">Immediate Quick Win</h4>
              </div>
              <p className="text-2xl text-blue-900 font-bold leading-snug">{resultData.quickWin}</p>
           </div>
           <div className="bg-black text-white p-10 rounded-[3rem] space-y-6">
              <div className="flex items-center gap-4 text-blue-400">
                 <div className="bg-white/10 p-3 rounded-2xl"><ArrowRight size={28} /></div>
                 <h4 className="font-semibold uppercase tracking-widest text-lg">The AI Advantage</h4>
              </div>
              <p className="text-xl text-gray-300 leading-relaxed font-medium">{resultData.aiAngle}</p>
           </div>
        </div>

        {/* Final CTA Area */}
        <div className="pt-12 text-center">
           <div className="max-w-3xl mx-auto space-y-12">
             <h2 className="text-4xl md:text-5xl font-bold uppercase text-black leading-tight">
               Ready to scale your <span className="text-[#1070e5] underline decoration-8 underline-offset-8 decoration-blue-100">{resultData.identity}</span> systems?
             </h2>
             <a 
               href="#"
               className="inline-flex items-center gap-6 bg-[#1070e5] hover:bg-[#005cc5] text-white text-3xl font-black py-8 px-16 rounded-[2.5rem] shadow-[0_20px_50px_rgba(16,112,229,0.3)] transition-all hover:scale-[1.03] uppercase tracking-wide text-center justify-center w-full md:w-auto"
             >
                Claim Free AI Strategy Session <BookOpen size={40} />
             </a>
             <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                <div className="flex items-center gap-3 text-gray-400 font-bold uppercase tracking-widest text-xs">
                   <div className="w-2 h-2 rounded-full bg-green-500" /> 100% Free Strategy
                </div>
                <div className="flex items-center gap-3 text-gray-400 font-bold uppercase tracking-widest text-xs">
                   <div className="w-2 h-2 rounded-full bg-green-500" /> Tailored Roadmap
                </div>
                <div className="flex items-center gap-3 text-gray-400 font-bold uppercase tracking-widest text-xs">
                   <div className="w-2 h-2 rounded-full bg-green-500" /> No-Pressure Consultation
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;