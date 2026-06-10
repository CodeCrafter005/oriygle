'use client';

import React from 'react';
import { EyeOff, ShieldAlert, Lock } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        {/* Title */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
          <Lock className="w-8 h-8 text-primary-orange" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
        </div>

        <p className="text-text-muted text-sm mb-8">
          Last Updated: June 10, 2026. Your privacy is paramount to us at Oriygle.
        </p>

        <div className="space-y-8 text-slate-200">
          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <EyeOff className="w-5 h-5 text-primary-orange" />
              1. Ephemeral Streams & Data Zero-Storage
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Oriygle utilizes WebRTC (Web Real-Time Communication) to link matches directly peer-to-peer. Video streams and audio feeds are sent straight between you and your match. **We do not record, intercept, or store your voice, face, or camera feed on our servers.**
            </p>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-primary-orange" />
              2. Text Messaging Privacy
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              All messages exchanged in text mode are delivered via secure Socket.IO relays. Once a conversation is skipped, disconnected, or closed, the chat history for that room is **deleted permanently** from memory and server cache. No logs are saved.
            </p>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl border-l-4 border-l-brand-purple">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-brand-purple-light" />
              3. Data Collected for Safety & Moderation
            </h2>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              To enforce our 18+ policy and curb harassment, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-400">
              <li>**IP Addresses**: Logged temporarily during connections to prevent spam and implement bans for violations.</li>
              <li>**User Reports**: If a user is reported, the report metadata (e.g. reason, timestamp, reported user ID) is saved in our system to execute warnings and suspensions.</li>
              <li>**Interests**: Saved in memory during matching to group like-minded people together. Deleted when queue exits.</li>
            </ul>
          </section>

          <section className="glass p-6 sm:p-8 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-3">4. Security Measures</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We implement industry-standard encryption protocols (HTTPS/WSS) for all signaling. However, please remember that you are chatting with strangers. Never disclose personal identifying details (e.g., bank accounts, full name, phone number, social handles) during a conversation.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
