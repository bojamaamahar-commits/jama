
import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const { translations } = useLanguage();

  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500 flex items-center justify-center gap-3">
        <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400" />
        {translations.header.title}
      </h1>
      <p className="mt-2 text-base sm:text-lg text-slate-400">
        {translations.header.subtitle}
      </p>
    </header>
  );
};

// Dummy export for lucide-react as it's not a real dependency in this environment
const Sparkles = ({ className }: { className: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);


export default Header;
