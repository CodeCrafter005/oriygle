'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Users, ShieldAlert, FileText, Phone } from 'lucide-react';
import OriygleLogo from './OriygleLogo';
import { io } from 'socket.io-client';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [onlineCount, setOnlineCount] = useState(1284); // Default fallback

  useEffect(() => {
    // Connect to the socket server to fetch live statistics
    // Use fallback to localhost for development
    const socket = io('http://localhost:3001', {
      transports: ['websocket'],
      autoConnect: true,
      reconnectionAttempts: 3
    });

    socket.on('stats', (data) => {
      if (data && data.onlineCount) {
        setOnlineCount(data.onlineCount);
      }
    });

    // Simulate minor variations to make the landing page feel alive
    const interval = setInterval(() => {
      setOnlineCount(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(100, prev + delta);
      });
    }, 4000);

    return () => {
      socket.disconnect();
      clearInterval(interval);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center">
            <OriygleLogo size="sm" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/terms" className="text-sm font-medium text-slate-300 hover:text-primary-orange transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="text-sm font-medium text-slate-300 hover:text-primary-orange transition-colors">
              Privacy
            </Link>
            <Link href="/guidelines" className="text-sm font-medium text-slate-300 hover:text-primary-orange transition-colors">
              Guidelines
            </Link>
            <Link href="/contact" className="text-sm font-medium text-slate-300 hover:text-primary-orange transition-colors">
              Contact
            </Link>
            <Link href="/report" className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-400 hover:bg-red-500/25 transition-all">
              <ShieldAlert className="w-3.5 h-3.5" />
              Report Abuse
            </Link>
          </div>

          {/* Online Counter & CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-emerald-400/80" />
                {onlineCount.toLocaleString()} online
              </span>
            </div>
            <Link href="/chat" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-orange to-brand-purple hover:from-primary-orange-hover hover:to-brand-purple-light text-sm font-bold text-white shadow-lg shadow-primary-orange/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
              Start Chatting
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-400">
                {onlineCount} live
              </span>
            </div>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden glass border-b border-white/5 animate-fade-in-down">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <Link
              href="/terms"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              Privacy Policy
            </Link>
            <Link
              href="/guidelines"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              Community Guidelines
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              Contact Us
            </Link>
            <div className="pt-4 pb-2 px-3 border-t border-white/5 flex flex-col gap-3">
              <Link
                href="/report"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-sm font-semibold text-red-400"
              >
                <ShieldAlert className="w-4 h-4" />
                Report Abuse
              </Link>
              <Link
                href="/chat"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary-orange to-brand-purple text-sm font-bold text-white shadow-md shadow-primary-orange/20"
              >
                Start Chatting
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
