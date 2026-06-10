import React from 'react';
import Image from 'next/image';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060a17]">
      {/* Background Radial Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#7b2cbf]/10 blur-[120px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-[#ff6b35]/5 blur-[100px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
        {/* Pulsing Logo Container */}
        <div className="relative mb-8 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] filter drop-shadow-[0_4px_20px_rgba(123,44,191,0.25)]">
          <Image
            src="/logo.png"
            alt="Oriygle Logo"
            width={180}
            height={80}
            priority
            className="object-contain"
          />
        </div>

        {/* Custom Saffron & Purple Ring Spinner */}
        <div className="relative w-12 h-12 mb-6">
          <div className="absolute inset-0 rounded-full border-2 border-white/5" />
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#ff6b35] animate-spin" />
          <div className="absolute inset-2 rounded-full border-t-2 border-l-2 border-[#7b2cbf] animate-[spin_1.5s_linear_infinite_reverse]" />
        </div>

        {/* Odia Connection Message */}
        <h3 className="text-lg font-bold text-white mb-2 tracking-wide font-display">
          ଓଡ଼ିgle ସଂଯୋଗ ହେଉଛି...
        </h3>
        
        {/* English Message */}
        <p className="text-xs text-slate-400 font-medium tracking-wide">
          Connecting to the global Odia network. Please wait.
        </p>
      </div>


    </div>
  );
}
