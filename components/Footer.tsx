import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-night-sky text-white/50 py-8 border-t border-white/10">
      <div className="container mx-auto px-6 text-center">
        <p className="font-sans text-sm">
          © {new Date().getFullYear()} Kejar Ilmu Meraih Mimpi. Dibuat dengan ✨ dan AI.
        </p>
      </div>
    </footer>
  );
};

export default Footer;