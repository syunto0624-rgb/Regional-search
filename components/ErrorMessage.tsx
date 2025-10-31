import React from 'react';

interface ErrorMessageProps {
  message: string;
  errorTitle: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, errorTitle }) => {
  return (
    <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg text-center" role="alert">
      <strong className="font-bold">{errorTitle} </strong>
      <span className="block sm:inline">{message}</span>
    </div>
  );
};
