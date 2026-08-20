import React from 'react';

interface MenuvvLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
  textColor?: string;
  className?: string;
  showStatusDot?: boolean;
}

export const MenuvvLogo: React.FC<MenuvvLogoProps> = ({
  size = 'md',
  showText = true,
  textColor = 'text-white',
  className = '',
  showStatusDot = false
}) => {
  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
    '2xl': 'w-24 h-24'
  };

  const textMap = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
    '2xl': 'text-4xl'
  };

  const iconClass = sizeMap[size];
  const textClass = textMap[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Exact uploaded logo SVG with green circle, bold M and 45deg flat shadow */}
      <div className={`relative ${iconClass} shrink-0 drop-shadow-md transition-transform hover:scale-105 duration-300`}>
        <svg 
          viewBox="0 0 500 500" 
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="menuvvCircleClipExact">
              <circle cx="250" cy="250" r="250"/>
            </clipPath>
          </defs>
          
          {/* Green Circle Base */}
          <circle cx="250" cy="250" r="250" fill="#38B34A"/>
          
          {/* 45-degree Diagonal Flat Shadow */}
          <g clipPath="url(#menuvvCircleClipExact)">
            <polygon points="190,140 250,236 310,140 400,230 400,350 310,260 250,326" fill="#000000" opacity="0.18"/>
            <polygon points="360,140 500,280 500,500 424,500 250,326 310,246 310,360 360,360" fill="#000000" opacity="0.18"/>
            <polygon points="250,326 424,500 280,500 140,360 190,360 190,246" fill="#000000" opacity="0.18"/>
          </g>
          
          {/* Pure White Bold 'M' (Exact shape from uploaded image) */}
          <path d="M 140 140 H 192 L 250 236 L 308 140 H 360 V 360 H 310 V 246 L 250 326 L 190 246 V 360 H 140 Z" fill="#FFFFFF"/>
        </svg>
      </div>

      {showText && (
        <div className="flex items-center gap-2">
          <span className={`font-black tracking-tight font-display ${textClass} ${textColor}`}>
            Menu<span className="text-[#38B34A]">vv</span>
          </span>
          {showStatusDot && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
