'use client';

import React from 'react';
import Link from 'next/link';
import { Video, MessageSquare, ShieldCheck, Heart, Zap, Sparkles, ArrowRight, Camera, UserCheck, RefreshCw } from 'lucide-react';
import OriygleLogo from '@/components/OriygleLogo';

export default function Home() {
  return (
    <div className="relative w-full flex flex-col bg-bg-dark overflow-hidden min-h-screen">
      {/* Background Decorative Blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary-orange/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-28 md:pb-32 flex flex-col items-center justify-center text-center">
        {/* Saffron & Purple Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-orange/10 border border-primary-orange/20 text-xs font-semibold text-primary-orange mb-8 animate-float">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Proudly connecting the global Odia family</span>
        </div>

        {/* Brand Title / Logo Refined */}
        <div className="mb-6">
          <OriygleLogo size="xl" />
        </div>

        {/* Tagline */}
        <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
          Connect with <span className="bg-gradient-to-r from-primary-orange via-amber-400 to-brand-purple bg-clip-text text-transparent filter drop-shadow-[0_2px_10px_rgba(255,107,53,0.15)]">Odia People</span> Around the World
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-lg text-text-muted mb-10 leading-relaxed">
          Meet Odia-speaking strangers instantly. Exchange stories, debate, share your love for Pakhala and Jatra, and build meaningful connections. Simply start and explore!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center mb-8">
          <Link
            href="/chat?mode=video"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-orange to-primary-orange-hover hover:from-primary-orange-hover hover:to-orange-600 text-base font-bold text-white shadow-xl shadow-primary-orange/25 hover:shadow-primary-orange/35 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <Video className="w-5 h-5" />
            Start Video Chat
          </Link>
          <Link
            href="/chat?mode=text"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-bg-light hover:bg-slate-800 border border-white/10 hover:border-white/20 text-base font-bold text-slate-200 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <MessageSquare className="w-5 h-5 text-brand-purple-light" />
            Start Text Chat
          </Link>
        </div>

        {/* Safety Warning */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-xs font-bold text-red-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Strictly 18+ Only</span>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
            Designed for Safer, Localized Connections
          </h2>
          <p className="text-base text-text-muted">
            Oriygle blends modern chat features with high-standard moderation to ensure a respectful environment that feels like home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Video Chat */}
          <div className="glass p-8 rounded-3xl hover:border-primary-orange/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-primary-orange/15 flex items-center justify-center text-primary-orange mb-6 group-hover:scale-110 transition-transform duration-300">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Random Video Chat</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Connect face-to-face via high-definition, low-latency WebRTC streams. Safe, instantaneous, and responsive.
            </p>
          </div>

          {/* Card 2: Text Chat */}
          <div className="glass p-8 rounded-3xl hover:border-brand-purple/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 flex items-center justify-center text-brand-purple-light mb-6 group-hover:scale-110 transition-transform duration-300">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Random Text Chat</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Prefer keeping your camera off? Match with random users in text-only mode and text in either Odia, English, or Odlish.
            </p>
          </div>

          {/* Card 3: Interest Matching */}
          <div className="glass p-8 rounded-3xl hover:border-emerald-500/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Interest Matching</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Add your tags (e.g. Sambalpuri, Odia Jatra, Software, Pakhala). The matching algorithm pairs you with people sharing your vibe.
            </p>
          </div>

          {/* Card 4: Community Focus */}
          <div className="glass p-8 rounded-3xl hover:border-indigo-500/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Odia Community Focus</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              A dedicated digital meeting spot for Odias inside Odisha, across other states of India, and the diaspora abroad.
            </p>
          </div>

          {/* Card 5: Secure Reporting */}
          <div className="glass p-8 rounded-3xl hover:border-red-500/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-red-500/15 flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Secure Reporting System</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Easily block and flag misbehavior. Multi-report systems automatically suspension-ban users who violate community terms.
            </p>
          </div>

          {/* Card 6: Instant Skip */}
          <div className="glass p-8 rounded-3xl hover:border-amber-500/20 transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Instant Skip / Next</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Not clicking with your match? Just press the "Next" button or press Escape. Connect to a brand new person in milliseconds.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
            How Oriygle Works
          </h2>
          <p className="text-base text-text-muted font-light">
            Getting connected takes less than 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 hover:border-primary-orange flex items-center justify-center text-primary-orange text-lg font-extrabold mb-4 transition-all duration-300">
              1
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Click Start</h4>
            <p className="text-xs text-text-muted">
              Choose either Video or Text chat from the landing page.
            </p>
          </div>

          {/* Line for MD screens */}
          <div className="hidden md:flex items-center justify-center h-16 text-slate-700 font-extrabold">
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 hover:border-primary-orange flex items-center justify-center text-primary-orange text-lg font-extrabold mb-4 transition-all duration-300">
              2
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Allow Camera/Mic</h4>
            <p className="text-xs text-text-muted">
              Grant standard browser permissions for WebRTC connections.
            </p>
          </div>

          {/* Line */}
          <div className="hidden md:flex items-center justify-center h-16 text-slate-700 font-extrabold">
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 hover:border-primary-orange flex items-center justify-center text-primary-orange text-lg font-extrabold mb-4 transition-all duration-300">
              3
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Get Matched</h4>
            <p className="text-xs text-text-muted">
              Matching engine pairs you with another online user instantly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mt-12 md:mt-16">
          <div className="md:col-start-2 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 hover:border-primary-orange flex items-center justify-center text-primary-orange text-lg font-extrabold mb-4 transition-all duration-300">
              4
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Chat Safely</h4>
            <p className="text-xs text-text-muted">
              Talk about culture, interests, or study. Abide by community rules.
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center h-16 text-slate-700 font-extrabold">
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 hover:border-primary-orange flex items-center justify-center text-primary-orange text-lg font-extrabold mb-4 transition-all duration-300">
              5
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Skip Anytime</h4>
            <p className="text-xs text-text-muted">
              Press "Next" to safely skip the conversation and match again.
            </p>
          </div>
        </div>
      </section>

      {/* Culture Callout / Banner */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-20">
        <div className="glass-accent p-8 md:p-12 rounded-[40px] text-center flex flex-col items-center justify-center relative overflow-hidden">
          {/* Circular accents inside */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-orange/20 rounded-full blur-2xl" />
          
          <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
            Connect Globally, Speak Locally 🗣️
          </h3>
          <p className="text-sm md:text-base text-slate-200 max-w-2xl mb-8 leading-relaxed">
            From London to Bhubaneswar, Dallas to Cuttack, Oriygle bridges thousands of miles. Practice your Odia, share Odia humor, and make friends who share your roots.
          </p>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-orange via-amber-500 to-brand-purple text-sm font-bold text-white hover:opacity-90 shadow-lg hover:shadow-primary-orange/20 transition-all duration-300"
          >
            Match Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
