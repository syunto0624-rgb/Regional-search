import React from 'react';
import { Place } from '../types';

interface ResultCardProps {
  place: Place;
  index: number;
}

const tagColors = [
  'bg-sky-500/10 text-sky-400 border-sky-500/30',
  'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'bg-amber-500/10 text-amber-400 border-amber-500/30',
  'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
  'bg-rose-500/10 text-rose-400 border-rose-500/30',
];

export const ResultCard: React.FC<ResultCardProps> = ({ place, index }) => {
  const colorClass = tagColors[index % tagColors.length];

  return (
    <div 
      className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 transition-all duration-300 shadow-lg"
      style={{ animationDelay: `${index * 100}ms`}}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${colorClass.split(' ')[0]} flex items-center justify-center text-xl font-bold border ${colorClass.split(' ')[2]}`}>
            {index + 1}
        </div>
        <div className="flex-grow">
            <h3 className="text-xl font-bold text-slate-100 mb-1">{place.name}</h3>
            <p className="text-slate-400 mb-4">{place.description}</p>
            <div className="flex items-start gap-2">
                <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full border ${colorClass}`}>
                    ✨ 特徴
                </span>
                <p className="text-slate-300 pt-0.5">{place.feature}</p>
            </div>
        </div>
      </div>
    </div>
  );
};