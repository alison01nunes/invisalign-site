
import React, { useState } from 'react';
import { BENEFITS } from '../constants.ts';

const BenefitCard: React.FC<{ benefit: typeof BENEFITS[0] }> = ({ benefit }) => {
  const [imgSrc, setImgSrc] = useState(benefit.imageUrl);
  const [loading, setLoading] = useState(true);

  return (
    <div className="group bg-white p-8 rounded-[2.5rem] shadow-sm border border-zinc-50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
      <div className={`relative w-full h-56 overflow-hidden rounded-3xl mb-8 bg-zinc-100 ${loading ? 'animate-pulse' : ''}`}>
        <img 
          src={imgSrc} 
          alt={benefit.title}
          onLoad={() => setLoading(false)}
          onError={() => setImgSrc(benefit.fallbackUrl)}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${benefit.imageUrl.includes('logo') ? 'p-12 object-contain bg-white' : ''}`}
        />
      </div>
      <h3 className="text-2xl font-bold mb-4 text-zinc-900 font-serif">{benefit.title}</h3>
      <p className="text-zinc-500 font-light leading-relaxed">{benefit.description}</p>
    </div>
  );
};

const Benefits: React.FC = () => {
  return (
    <section className="bg-zinc-50 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que escolher o tratamento Invisalign?</h2>
          <div className="h-1 w-20 bg-zinc-900 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {BENEFITS.map((benefit, idx) => (
            <BenefitCard key={idx} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;