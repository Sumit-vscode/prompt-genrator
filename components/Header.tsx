
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 border-b border-slate-700 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <SparklesIcon className="w-8 h-8 text-brand-accent" />
        <h1 className="ml-3 text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-transparent bg-clip-text">
          Gemini Image Re-Generator
        </h1>
      </div>
    </header>
  );
};
