
import React, { useState } from 'react';
import { DOCTOR_NAME, WHATSAPP_LINK } from '../constants';

interface FooterProps {
  onCtaClick: () => void;
  onAdminTrigger: () => void;
}

const Footer: React.FC<FooterProps> = ({ onCtaClick, onAdminTrigger }) => {
  const [clickBuffer, setClickBuffer] = useState(0);

  const handleAdminClick = () => {
    const nextCount = clickBuffer + 1;
    if (nextCount >= 5) {
      onAdminTrigger();
      setClickBuffer(0);
    } else {
      setClickBuffer(nextCount);
    }
  };

  return (
    <footer className="py-24 px-6 border-t border-zinc-100 text-center bg-white">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs text-zinc-400 uppercase tracking-[0.3em] mb-8">Agende a sua avaliação inicial</p>
        
        <a 
          href={WHATSAPP_LINK} 
          target="_blank"
          rel="noopener noreferrer"
          onClick={onCtaClick}
          className="text-zinc-900 font-bold text-2xl md:text-3xl border-b-2 border-zinc-900 pb-2 hover:text-zinc-500 hover:border-zinc-500 transition-all duration-300"
        >
          Clique aqui e fale connosco agora
        </a>
        
        <div className="mt-32 opacity-20 hover:opacity-100 transition-opacity duration-500">
          <button 
            onClick={handleAdminClick}
            className="text-[9px] uppercase tracking-[0.5em] text-zinc-900 font-bold"
          >
            Painel de Controle
          </button>
        </div>

        <p className="mt-16 text-[10px] text-zinc-300 uppercase tracking-widest">
          © {new Date().getFullYear()} {DOCTOR_NAME}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
