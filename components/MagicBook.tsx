import React, { useState } from 'react';
import { Search, Sparkles, Book, Loader2 } from 'lucide-react';
import { askTheMagicBook } from '../services/geminiService';

const MagicBook: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setIsOpen(true);
    setAnswer('');
    
    const response = await askTheMagicBook(question);
    
    // Simulate typing effect
    setLoading(false);
    let i = 0;
    const typeInterval = setInterval(() => {
        setAnswer(prev => prev + response.charAt(i));
        i++;
        if (i >= response.length) clearInterval(typeInterval);
    }, 20);
  };

  return (
    <section id="magic-book" className="py-24 bg-gradient-to-b from-purple-900 to-night-sky relative overflow-hidden">
      {/* Decorative magnifying glass from poster */}
      <div className="absolute top-10 left-10 md:left-40 opacity-10 rotate-12 pointer-events-none">
        <Search size={300} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
                <Sparkles className="text-star-gold mr-2" />
                <span className="font-display font-bold text-white tracking-wider">TANYA MENTOR AI</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
                Jelajahi Dunia Pengetahuan
            </h2>
            <p className="text-purple-200 mb-12 text-lg">
                Gunakan "Kaca Pembesar" ajaib ini untuk bertanya apa saja tentang pelajaran, motivasi, atau mimpi-mimpimu.
            </p>

            {/* Input Area */}
            <form onSubmit={handleAsk} className="relative max-w-2xl mx-auto mb-16">
                <input 
                    type="text" 
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Contoh: Bagaimana cara menjadi astronot?"
                    className="w-full pl-8 pr-16 py-6 rounded-full bg-white/10 backdrop-blur-md border-2 border-white/30 text-white placeholder-purple-300 focus:outline-none focus:border-star-gold focus:bg-night-sky/80 transition-all text-lg shadow-xl"
                />
                <button 
                    type="submit"
                    disabled={loading || !question}
                    className="absolute right-3 top-3 bg-gradient-to-br from-star-gold to-orange-500 p-3 rounded-full text-night-sky hover:scale-110 transition-transform disabled:opacity-50 disabled:scale-100"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <Search />}
                </button>
            </form>

            {/* The Magic Book Output */}
            <div className={`
                relative bg-[#fdf6e3] text-night-sky rounded-xl shadow-[0_0_50px_rgba(255,215,0,0.2)] 
                transition-all duration-700 max-w-3xl mx-auto overflow-hidden
                ${isOpen ? 'max-h-[800px] opacity-100 p-8 md:p-12 scale-100' : 'max-h-0 opacity-0 p-0 scale-95'}
            `}>
                {/* Book Binding Visuals */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#d4c5a0] to-[#fdf6e3] border-r border-[#c2b280]"></div>
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[#d4c5a0] to-[#fdf6e3]"></div>
                
                <div className="pl-6 md:pl-8 relative z-10">
                    <div className="flex items-center gap-3 mb-6 border-b-2 border-[#e6dbb8] pb-4">
                        <Book className="text-purple-900" />
                        <h3 className="font-display font-bold text-2xl text-purple-900">Jawaban Buku Ajaib</h3>
                    </div>
                    
                    <div className="font-sans text-lg leading-relaxed text-gray-800 text-left min-h-[100px]">
                       {loading ? (
                           <div className="flex items-center justify-center h-20 text-purple-600">
                               <span className="animate-pulse">Sedang membalik halaman...</span>
                           </div>
                       ) : (
                           <div dangerouslySetInnerHTML={{ __html: answer.replace(/\n/g, '<br/>') }} />
                       )}
                    </div>

                    <div className="mt-8 text-right">
                        <span className="text-sm font-handwriting text-purple-600 opacity-70 italic">~ Teruslah belajar!</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default MagicBook;