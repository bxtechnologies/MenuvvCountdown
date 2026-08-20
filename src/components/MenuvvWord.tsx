import React from 'react';

interface MenuvvWordProps {
  className?: string;
  greenClass?: string;
}

export const MenuvvWord: React.FC<MenuvvWordProps> = ({
  className = '',
  greenClass = 'text-[#38B34A]'
}) => {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      Menu<span className={greenClass}>vv</span>
    </span>
  );
};
