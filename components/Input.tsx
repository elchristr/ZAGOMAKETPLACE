import React, { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-bold text-black uppercase tracking-wider mb-2">{label}</label>}
      <input
        className={`w-full border-2 border-black bg-white px-4 py-3 text-black placeholder-gray-500 focus:outline-none focus:ring-0 focus:bg-gray-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-mono text-sm ${error ? 'border-red-600' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs font-bold text-red-600 uppercase bg-red-100 p-1 inline-block border border-red-600">{error}</p>}
    </div>
  );
};

export const TextArea: React.FC<TextAreaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-bold text-black uppercase tracking-wider mb-2">{label}</label>}
      <textarea
        className={`w-full border-2 border-black bg-white px-4 py-3 text-black placeholder-gray-500 focus:outline-none focus:ring-0 focus:bg-gray-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-mono text-sm ${error ? 'border-red-600' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs font-bold text-red-600 uppercase bg-red-100 p-1 inline-block border border-red-600">{error}</p>}
    </div>
  );
};