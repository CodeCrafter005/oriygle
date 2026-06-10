'use client';

import React from 'react';
import Image from 'next/image';

interface OriygleLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withImageOnly?: boolean;
}

export default function OriygleLogo({ className = '', size = 'md', withImageOnly = false }: OriygleLogoProps) {
  // Dimension mappings
  const dimensions = {
    sm: { width: 90, height: 40 },
    md: { width: 140, height: 60 },
    lg: { width: 200, height: 86 },
    xl: { width: 300, height: 130 }
  };

  const { width, height } = dimensions[size];

  if (withImageOnly) {
    return (
      <div className={`relative inline-block ${className}`}>
        <Image
          src="/logo.png"
          alt="Oriygle Logo"
          width={width}
          height={height}
          priority
          className="object-contain filter drop-shadow-[0_0_8px_rgba(123,44,191,0.25)] brightness-110"
        />
      </div>
    );
  }

  // Combined version: Shows image logo but falls back gracefully or uses extra styling
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex items-center">
        {/* Render logo image */}
        <Image
          src="/logo.png"
          alt="Oriygle Logo"
          width={width}
          height={height}
          priority
          className="object-contain filter drop-shadow-[0_4px_12px_rgba(123,44,191,0.3)] transition-transform duration-300 hover:scale-105"
        />
      </div>
    </div>
  );
}
