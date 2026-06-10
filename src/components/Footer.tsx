'use client';

import React from 'react';
import Link from 'next/link';
import OriygleLogo from './OriygleLogo';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-bg-dark border-t border-white/5 py-12 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-brand-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/5">
          {/* Logo & Slogan */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link href="/">
              <OriygleLogo size="sm" />
            </Link>
            <p className="text-xs text-text-muted text-center md:text-left">
              The premier random video chat platform connecting Odia souls worldwide.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link href="/terms" className="text-xs font-semibold text-text-muted hover:text-primary-orange transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="text-xs font-semibold text-text-muted hover:text-primary-orange transition-colors">
              Privacy Policy
            </Link>
            <Link href="/guidelines" className="text-xs font-semibold text-text-muted hover:text-primary-orange transition-colors">
              Community Guidelines
            </Link>
            <Link href="/contact" className="text-xs font-semibold text-text-muted hover:text-primary-orange transition-colors">
              Contact Us
            </Link>
            <Link href="/report" className="text-xs font-semibold text-red-400 hover:text-red-300 transition-colors">
              Report Abuse
            </Link>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-text-muted text-center sm:text-left">
            &copy; {new Date().getFullYear()} Oriygle. All rights reserved.
          </p>
          
          <p className="text-[10px] text-text-muted/60 flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" /> for Odisha & the global Odia community.
          </p>
        </div>
      </div>
    </footer>
  );
}
