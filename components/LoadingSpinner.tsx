import React from 'react';

interface LoadingSpinnerProps {
  translations: {
    loadingTitle: string;
    loadingMessage: string;
  }
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ translations }) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center">
      <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-lg text-slate-300 font-semibold">{translations.loadingTitle}</p>
      <p className="text-slate-500">{translations.loadingMessage}</p>
    </div>
  );
};
