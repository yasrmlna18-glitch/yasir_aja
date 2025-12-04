import React from 'react';
import { Sparkles, Send } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSteps = () => {
    document.getElementById('steps')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-night-sky via-dream-purple to-purple-900">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-star-gold opacity-70 animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Clouds */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-white/10 to-transparent blur-3xl z-0 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="animate-float mb-8 inline-block">
            <Sparkles className="w-12 h-12 text-star-gold mx-auto mb-4" />
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 tracking-wide drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
          KEJAR ILMU <br />
          <span className="text-star-gold">MERAIH MIMPI</span>
        </h1>
        
        <p className="font-sans text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed text-purple-100">
          "Setiap halaman buku adalah satu langkah menuju cita-cita."
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
                onClick={scrollToSteps}
                className="group relative px-8 py-4 bg-gradient-to-r from-star-gold to-yellow-600 rounded-full font-bold text-night-sky text-lg shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:scale-105 transition-all duration-300"
            >
                Mulai Melangkah
                <span className="absolute -top-2 -right-2 bg-white text-xs px-2 py-1 rounded-full animate-bounce">Ayo!</span>
            </button>
            <button 
                 onClick={() => document.getElementById('magic-book')?.scrollIntoView({ behavior: 'smooth' })}
                 className="px-8 py-4 border-2 border-white/30 rounded-full font-bold text-white text-lg hover:bg-white/10 transition-all backdrop-blur-sm flex items-center gap-2"
            >
                Tanya Mentor AI <Send size={18} />
            </button>
        </div>

        {/* Paper Plane Decor */}
        <div className="absolute top-1/4 right-[10%] opacity-60 animate-float-delayed hidden md:block">
            <Send className="w-16 h-16 text-white rotate-12" strokeWidth={1} />
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-[calc(100%+1.3px)] h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-purple-900"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;