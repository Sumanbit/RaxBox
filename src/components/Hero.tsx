import { ChefHat, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-transparent to-transparent"></div>

      <div
        className={`max-w-4xl mx-auto text-center z-10 transition-all duration-1500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="flex justify-center mb-6">
          <div className="relative">
            <ChefHat className="w-20 h-20 text-amber-400 animate-bounce" strokeWidth={1.5} />
            <Sparkles className="w-6 h-6 text-amber-300 absolute -top-2 -right-2 animate-pulse" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Happy Birthday
        </h1>

        <div className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6"></div>

        <p className="text-3xl md:text-4xl text-amber-300 font-light mb-8">
          January 18th
        </p>

        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
          To a man who turned ordinary ingredients into extraordinary journeys,
          and transformed every challenge into a masterpiece of resilience.
        </p>

        <div className="mt-12 flex flex-col items-center gap-3">
          <p className="text-lg text-amber-200/80 italic">
            Born 18th January 1992
          </p>
          <p className="text-base text-slate-400">
            From village dreams to world-class kitchens
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-amber-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-amber-400/30 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-amber-300/20 rounded-full animate-pulse delay-100"></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-amber-500/30 rounded-full animate-pulse delay-200"></div>
        <div className="absolute bottom-60 right-10 w-3 h-3 bg-amber-400/20 rounded-full animate-pulse delay-300"></div>
      </div>
    </section>
  );
}
