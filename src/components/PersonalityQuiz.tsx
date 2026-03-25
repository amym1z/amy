import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Music, Zap, Flame, CheckCircle2 } from 'lucide-react';

export const PersonalityQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<null | { name: string; desc: string; color: string }>(null);

  const questions = [
    {
      text: "What's your ideal Friday night?",
      options: [
        { label: "Main stage at a festival", icon: <Music />, type: "classic" },
        { label: "Late night gaming session", icon: <Zap />, type: "zero" },
        { label: "Beach bonfire with friends", icon: <Flame />, type: "mango" }
      ]
    },
    {
      text: "Pick your energy level:",
      options: [
        { label: "Steady & Reliable", icon: <CheckCircle2 />, type: "classic" },
        { label: "High Voltage", icon: <Zap />, type: "zero" },
        { label: "Chill & Tropical", icon: <Sparkles />, type: "mango" }
      ]
    }
  ];

  const handleAnswer = (type: string) => {
    const newAnswers = [...answers, type];
    if (step < questions.length - 1) {
      setAnswers(newAnswers);
      setStep(step + 1);
    } else {
      // Calculate result
      const counts = newAnswers.reduce((acc: any, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
      }, {});
      
      const winner = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
      
      if (winner === 'classic') setResult({ name: 'Pepsi Classic', desc: 'You value the legends. Bold, timeless, and always ready for the moment.', color: 'bg-pepsi-blue' });
      else if (winner === 'zero') setResult({ name: 'Pepsi Zero Sugar', desc: 'You live on the edge. Maximum energy, zero compromises.', color: 'bg-pepsi-black border border-white/20' });
      else setResult({ name: 'Pepsi Mango', desc: 'You bring the sunshine. Sweet, unexpected, and totally refreshing.', color: 'bg-orange-500' });
    }
  };

  return (
    <section className="py-24 bg-pepsi-blue/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-pepsi-black border border-white/10 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pepsi-blue/10 blur-[100px] -mr-32 -mt-32" />
          
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="relative z-10"
              >
                <div className="text-center mb-12">
                  <span className="text-pepsi-blue font-bold uppercase tracking-widest text-sm mb-4 block">Personalization Hook</span>
                  <h2 className="text-4xl md:text-5xl font-black italic mb-4">What's Your Pepsi <br /> <span className="text-pepsi-blue">Personality?</span></h2>
                  <div className="flex justify-center gap-2 mt-6">
                    {questions.map((_, i) => (
                      <div key={i} className={`h-1 w-12 rounded-full transition-colors duration-500 ${i <= step ? 'bg-pepsi-blue' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>

                <div className="grid gap-4">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => handleAnswer(opt.type)}
                      className="group flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-pepsi-blue hover:bg-pepsi-blue/10 transition-all text-left"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-pepsi-blue group-hover:text-white transition-colors">
                        {opt.icon}
                      </div>
                      <span className="text-xl font-bold">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center relative z-10"
              >
                <div className={`w-32 h-32 ${result.color} rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl`}>
                   <Sparkles size={48} className="text-white" />
                </div>
                <span className="text-pepsi-blue font-bold uppercase tracking-widest text-sm mb-4 block">Your Match Is...</span>
                <h3 className="text-5xl font-black italic mb-6">{result.name}</h3>
                <p className="text-xl text-white/70 mb-10 max-w-md mx-auto">{result.desc}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-primary">Grab a Can</button>
                  <button onClick={() => { setStep(0); setResult(null); setAnswers([]); }} className="text-sm font-bold uppercase tracking-widest hover:text-pepsi-blue transition-colors">Retake Quiz</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
