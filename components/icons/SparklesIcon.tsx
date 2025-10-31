
import React from 'react';

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m12 3-1.9 3.8-3.8 1.9 3.8 1.9 1.9 3.8 1.9-3.8 3.8-1.9-3.8-1.9L12 3z" />
    <path d="M5 13l-1 2-2 1 2 1 1 2 1-2 2-1-2-1-1-2z" />
    <path d="m21 13-1 2-2 1 2 1 1 2 1-2 2-1-2-1-1-2z" />
  </svg>
);
