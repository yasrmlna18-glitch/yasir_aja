import React, { useState, useEffect } from 'react';
import { Send, Plus, X } from 'lucide-react';
import { Dream } from '../types';

const DreamSky: React.FC = () => {
  const [dreams, setDreams] = useState<Dream[]>([
    { id: '1', text: "Menjadi Dokter", author: "Budi", x: 10, y: 20, delay: 0 },
    { id: '2', text: "Keliling Dunia", author: "Siti", x: 70, y: 50, delay: 2 },
    { id: '3', text: "Membuat Robot", author: "Andi", x: 30, y: 80, delay: 4 },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDream, setNewDream] = useState('');

  const addDream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDream.trim()) return;

    const dream: Dream = {
      id: Date.now().toString(),
      text: newDream,
      author: 'Aku',
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      delay: 0
    };

    setDreams(prev => [...prev, dream]);
    setNewDream('');
    setIsModalOpen(false);
  };

  return (
    <section className="relative h-[600px] bg-[#1a1c50] overflow-hidden border-t border-white/10">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="container mx-auto px-6 relative z-10 h-full flex flex-col items-center justify-center pointer-events-none">
         <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 drop-shadow-md">Terbangkan Mimpimu</h2>
         <p className="text-purple-200 mb-8 max-w-md text-center">Tuliskan cita-citamu dan biarkan ia terbang tinggi di angkasa harapan.</p>
         
         <button 
            onClick={() => setIsModalOpen(true)}
            className="pointer-events-auto flex items-center gap-2 bg-star-gold hover:bg-yellow-400 text-night-sky font-bold py-3 px-6 rounded-full transition-all transform hover:scale-105 shadow-lg"
         >
            <Plus size={20} /> Tulis Mimpi
         </button>
      </div>

      {/* Flying Dreams */}
      {dreams.map((dream) => (
        <div 
            key={dream.id}
            className="absolute animate-float"
            style={{
                left: `${dream.x}%`,
                top: `${dream.y}%`,
                animationDelay: `${dream.delay}s`,
                animationDuration: '8s'
            }}
        >
            <div className="group relative cursor-pointer pointer-events-auto">
                <Send className="w-8 h-8 text-white/70 rotate-[-45deg] group-hover:text-star-gold transition-colors" strokeWidth={1.5} />
                <div className="absolute left-10 top-0 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity w-max max-w-[200px]">
                    <p className="font-bold text-star-gold text-sm">{dream.text}</p>
                    <p className="text-xs text-white/60">by {dream.author}</p>
                </div>
            </div>
        </div>
      ))}

      {/* Modal */}
      {isModalOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto p-4">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl relative">
                <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <X size={24} />
                </button>
                <h3 className="text-2xl font-display font-bold text-night-sky mb-4">Apa Mimpimu?</h3>
                <form onSubmit={addDream}>
                    <textarea 
                        value={newDream}
                        onChange={(e) => setNewDream(e.target.value)}
                        className="w-full h-32 p-4 border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:outline-none resize-none mb-4 text-gray-700"
                        placeholder="Aku ingin menjadi..."
                        autoFocus
                    />
                    <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 rounded-xl hover:bg-purple-700 transition-colors">
                        Terbangkan! 🚀
                    </button>
                </form>
            </div>
        </div>
      )}
    </section>
  );
};

export default DreamSky;