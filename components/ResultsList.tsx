import React from 'react';
import { Place } from '../types';
import { ResultCard } from './ResultCard';

interface ResultsListProps {
  places: Place[];
}

export const ResultsList: React.FC<ResultsListProps> = ({ places }) => {
  return (
    <div className="space-y-4 animate-fade-in">
      {places.map((place, index) => (
        <ResultCard 
          key={index} 
          place={place} 
          index={index}
        />
      ))}
    </div>
  );
};

const fadeInAnimation = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
`;

// Inject animation keyframes into a style tag in the head
if (typeof window !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = fadeInAnimation;
    document.head.appendChild(styleSheet);
}