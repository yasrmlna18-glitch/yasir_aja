import React, { useState } from 'react';
import { BookOpen, Eye, Heart, Lightbulb, TrendingUp } from 'lucide-react';
import { KnowledgeStep } from '../types';

const stepsData: KnowledgeStep[] = [
  {
    id: 1,
    title: "Ilmu Membuka Wawasan",
    description: "Seperti jendela dunia, membaca buku memperluas pandanganmu tentang hal-hal baru yang belum pernah kamu ketahui sebelumnya.",
    icon: 'book'
  },
  {
    id: 2,
    title: "Berwawasan Luas",
    description: "Dengan pengetahuan, kamu bisa melihat masalah dari berbagai sudut pandang dan menemukan solusi yang kreatif.",
    icon: 'eye'
  },
  {
    id: 3,
    title: "Bijak Berperilaku",
    description: "Ilmu mengajarkan kita nilai-nilai kebaikan, membuat kita lebih sopan, hormat, dan bijaksana dalam bertindak.",
    icon: 'heart'
  },
  {
    id: 4,
    title: "Hidup Lebih Baik",
    description: "Pendidikan adalah kunci untuk membuka pintu peluang karir dan masa depan yang lebih cerah.",
    icon: 'trending'
  } as any, // lazy typing fix for icon mapping below
  {
    id: 5,
    title: "Hidup Berkualitas",
    description: "Mencapai impianmu berarti menciptakan kehidupan yang bermakna bagi diri sendiri dan orang lain.",
    icon: 'bulb'
  } as any
];

const KnowledgeSteps: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'book': return <BookOpen className="w-8 h-8" />;
      case 'eye': return <Eye className="w-8 h-8" />;
      case 'heart': return <Heart className="w-8 h-8" />;
      case 'trending': return <TrendingUp className="w-8 h-8" />;
      case 'bulb': return <Lightbulb className="w-8 h-8" />;
      default: return <BookOpen className="w-8 h-8" />;
    }
  };

  return (
    <section id="steps" className="py-20 bg-purple-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Tangga Menuju Cita-Cita</h2>
          <p className="text-purple-200 text-lg">Setiap langkah kecil membawamu lebih dekat ke tujuan.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for mobile */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-white/20 md:hidden"></div>

          <div className="flex flex-col gap-8 md:gap-0">
            {stepsData.map((step, index) => (
              <div 
                key={step.id}
                className={`flex items-center gap-6 md:gap-0 group cursor-pointer transition-all duration-500
                  ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}
                `}
                onMouseEnter={() => setActiveStep(step.id)}
                onClick={() => setActiveStep(step.id)}
              >
                {/* Visual Step (Staircase effect on Desktop) */}
                <div className={`
                    hidden md:flex w-1/2 justify-end px-12 relative
                    ${index % 2 !== 0 ? 'justify-start' : ''}
                `}>
                   <div className={`
                      text-right transition-opacity duration-500
                      ${activeStep === step.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                      ${index % 2 !== 0 ? 'text-left' : ''}
                   `}>
                      <h3 className="text-2xl font-bold text-star-gold mb-2">{step.title}</h3>
                      <p className="text-purple-100">{step.description}</p>
                   </div>
                </div>

                {/* The Step Connector/Icon */}
                <div className="relative z-10 shrink-0">
                    <div className={`
                        w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center
                        border-4 border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]
                        transition-all duration-300 transform group-hover:scale-110
                        ${activeStep === step.id ? 'bg-star-gold text-purple-900 border-star-gold' : 'bg-night-sky text-white'}
                    `}>
                        {getIcon(step.icon)}
                    </div>
                </div>

                {/* Mobile Content Card (Visible only on mobile) */}
                <div className="md:hidden flex-1 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                    <h3 className="text-xl font-bold text-star-gold mb-2">{step.title}</h3>
                    <p className="text-gray-200 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* SVG Connector Line for Desktop */}
          <svg className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-20 hidden md:block pointer-events-none z-0" overflow="visible">
             <path 
                d={`M 40 0 L 40 ${stepsData.length * 100}`} 
                stroke="rgba(255,255,255,0.2)" 
                strokeWidth="4" 
                strokeDasharray="8 8"
             />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeSteps;