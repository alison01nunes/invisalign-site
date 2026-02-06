
import React from 'react';
import { DOCTOR_NAME } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="py-10 px-6 flex justify-center sticky top-0 bg-white/80 backdrop-blur-md z-40 transition-all">
      <div className="text-center group">
        <h2 className="text-xl tracking-[0.25em] uppercase font-light text-zinc-900 group-hover:tracking-[0.35em] transition-all duration-500">
          {DOCTOR_NAME}
        </h2>
        <div className="h-[1px] w-12 bg-zinc-900 mx-auto mt-2 group-hover:w-24 transition-all duration-500"></div>
      </div>
    </nav>
  );
};

export default Navbar;
