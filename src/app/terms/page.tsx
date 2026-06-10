'use client';

import React from 'react';
import { ShieldCheck, FileText, AlertTriangle } from 'lucide-react';

export default function Terms() {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10">
        {/* Title */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
          <FileText className="w-8 h-8 text-primary-orange" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms & Conditions</h1>
        </div>

        <p className="text-text-muted text-sm mb-8">
          Last Updated: June 10, 2026. Please read these Terms and Conditions carefully before using Oriygle.
        </p>

        {/* Sections */}
        <div className="space-y-8 text-slate-200">
          <section className="glass p-6 sm:p-8 rounded-2xl border-l-4 border-l-primary-orange">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-primary-orange" />
              1. Age Restriction
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Oriygle is strictly intended for individuals who are **18 years of age or older**. By entering the platform and clicking start, you represent and warrant that you are at least 18 years old. Underage access will result in an immediate and permanent IP-level ban.
            </p>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl border-l-4 border-l-red-500">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              2. Strictly Prohibited Content
            </h2>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              To keep the community safe and family-friendly in a cultural context, you must NOT display, promote, broadcast, share, or engage in any of the following:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400 pl-4 list-disc">
              <li>Sexual content, nudity, or pornography</li>
              <li>Explicit, suggestive, or obscene behavior</li>
              <li>Tobacco use, cigarettes, or vaping</li>
              <li>Alcohol consumption or container display</li>
              <li>Drug use, narcotics, or illegal substances</li>
              <li>Harassment, hate speech, or bullying</li>
              <li>Violence, self-harm, or graphic threats</li>
              <li>Spamming, commercial advertising, or scams</li>
              <li>Sharing personal info of others without consent</li>
            </ul>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-3">3. User Responsibility & Privacy</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              You are solely and fully responsible for all actions taken, files shared, or statements made during your chat sessions. Conversations may be monitored, reported, or reviewed by automated or community filters for safety, moderation, and enforcement of guidelines.
            </p>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-3">4. Enforcement & Bans</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We operate a strict, automated enforcement policy. Violations of these terms may result in:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-400">
              <li>Direct warnings displayed in-app</li>
              <li>Temporary matchmaking suspensions (1 hr - 7 days)</li>
              <li>Permanent account and network IP access bans</li>
            </ul>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-3">5. Disclaimer</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Oriygle is provided on an "as-is" basis. We do not guarantee matching speeds, the character of connected users, or uninterrupted service. We assume no liability for interactions, connections, or data transfers initiated on this platform.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
