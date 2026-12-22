import React from 'react';

interface BrandMarkProps {
  onClick?: () => void;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ onClick, className = '' }) => {
  const content = (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="8" fill="#28243A" />
        <path
          d="M7.5 19.5V8.5H15.5C17.433 8.5 19 10.067 19 12C19 13.933 17.433 15.5 15.5 15.5H10.5"
          stroke="#F98AC7"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 19.5L18.5 13.5L21 19.5"
          stroke="#EEE9FF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-[#28243A]">
        EduMate AI
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28243A] rounded-lg cursor-pointer"
      >
        {content}
      </button>
    );
  }

  return content;
};
