'use client';

import React from 'react';
import { Heart, Users, CheckCircle, ShieldAlert } from 'lucide-react';

export default function Guidelines() {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        {/* Title */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
          <Users className="w-8 h-8 text-primary-orange" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Community Guidelines</h1>
        </div>

        <p className="text-text-muted text-sm mb-8 leading-relaxed">
          Welcome to Oriygle! We are built specifically to provide a clean, secure, and culturally respectful platform for the global Odia family. Our rules ensure that all members feel safe and welcome.
        </p>

        <div className="space-y-8 text-slate-200">
          <section className="glass p-6 sm:p-8 rounded-2xl border-l-4 border-l-amber-500">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-amber-500" />
              1. The Odia Value System (Ethos)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Oriya culture is rooted in humility, mutual respect, and a strong sense of community. We expect users to interact politely, avoid abusive language, and share positive dialogues. Maintain decency when representing our culture to peers globally.
            </p>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              2. Zero-Tolerance Rules
            </h2>
            <p className="text-sm text-slate-300 mb-3">
              Engaging in any of the following behavior will trigger immediate reporting and an automated ban:
            </p>
            <ul className="space-y-3 pl-4 list-disc text-sm text-slate-400">
              <li>
                <strong className="text-slate-200">Explicit Media & Nudity:</strong> Any sexual actions, clothing removal, or obscene physical displays.
              </li>
              <li>
                <strong className="text-slate-200">Substance Use:</strong> Do not smoke, vape, drink alcohol, or consume drugs on camera. Keep all substance containers off-screen.
              </li>
              <li>
                <strong className="text-slate-200">Hate Speech & Bullying:</strong> Bullying, racial/caste slurs, religious slurs, or harassment targeting gender or origin.
              </li>
              <li>
                <strong className="text-slate-200">Impersonation & Scams:</strong> Faking your identity, trying to extort money/recharges, or spamming commercial links.
              </li>
            </ul>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              3. Good Etiquette Tips
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
              <div className="p-4 rounded-xl bg-slate-900/50">
                <h4 className="font-bold text-white mb-2">Do:</h4>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-400">
                  <li>Greet with a friendly "Jai Jagannath" or "Namaskar".</li>
                  <li>Speak clearly in Odia, Sambalpuri, or English.</li>
                  <li>Respect boundaries if someone skips you.</li>
                  <li>Select relevant interests to match faster.</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/50">
                <h4 className="font-bold text-white mb-2">Don't:</h4>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-400">
                  <li>Don't beg for numbers or Instagram profiles.</li>
                  <li>Don't point your camera at a blank screen.</li>
                  <li>Don't record or screenshot chats.</li>
                  <li>Don't spam messages in text chat.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
