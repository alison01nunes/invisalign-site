
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 md:py-32 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <span className="inline-block px-4 py-1.5 border border-zinc-900 text-[10px] uppercase tracking-[0.3em] mb-8 font-semibold">
        Tecnologia & Estética
      </span>
      <h1 className="text-4xl md:text-7xl font-bold leading-[1.1] mb-8 tracking-tight">
        Alinhe o seu sorriso com <span className="italic font-serif">Invisalign</span>: o aparelho invisível que transforma sem aparecer.
      </h1>
      <p className="text-lg md:text-xl text-zinc-500 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
        Tratamento moderno, confortável e discreto, conduzido com excelência pelo Dr. Elton Umbelino.
      </p>

      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onCtaClick}
        className="group relative inline-flex items-center justify-center bg-zinc-900 text-white px-10 py-6 rounded-full text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-zinc-800 hover:scale-105 active:scale-95 shadow-xl shadow-zinc-200"
      >
        <span>Quero Agendar um Consulta</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    </main>
  );
};

export default Hero;