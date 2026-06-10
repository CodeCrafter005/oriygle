'use client';

import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, Send, AlertTriangle } from 'lucide-react';

export default function Report() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    reportedUser: '',
    reason: 'explicit',
    details: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ reportedUser: '', reason: 'explicit', details: '' });
    }, 800);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        {/* Title */}
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
          <ShieldAlert className="w-8 h-8 text-red-500" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Report Abuse</h1>
        </div>

        <div className="glass p-6 sm:p-8 rounded-3xl border border-red-500/10 mb-8 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-white mb-1">Safety First Policy</h4>
            <p className="text-xs text-text-muted leading-relaxed">
              Oriygle has a zero-tolerance policy for sexual harassment, underage usage, drug/alcohol usage, and explicit content. Report violations below. For immediate bans, report users during the active chat session.
            </p>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border border-white/5">
          {submitted ? (
            <div className="text-center py-12 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Report Submitted Successfully</h3>
              <p className="text-sm text-text-muted max-w-sm mb-6">
                Thank you for helping keep Oriygle safe. Our safety team will review the reports, verify IP mappings, and issue permanent suspensions/bans if guidelines are violated.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-bg-light hover:bg-slate-800 text-xs font-semibold text-white transition-all"
              >
                Submit another report
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="reportedUser" className="block text-xs font-bold text-slate-300 mb-2">
                  Match Name / IP (If Known)
                </label>
                <input
                  type="text"
                  id="reportedUser"
                  required
                  value={formData.reportedUser}
                  onChange={(e) => setFormData({ ...formData, reportedUser: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all text-sm"
                  placeholder="e.g. Stranger matching, or exact name displayed"
                />
              </div>

              <div>
                <label htmlFor="reason" className="block text-xs font-bold text-slate-300 mb-2">
                  Violation Reason
                </label>
                <select
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-white focus:outline-none focus:border-red-500 transition-all text-sm"
                >
                  <option value="explicit">Nudity, Sexual or Explicit Content</option>
                  <option value="substances">Tobacco, Vaping, Alcohol, or Drugs</option>
                  <option value="underage">Underage User (Under 18)</option>
                  <option value="harassment">Harassment, Threats, or Hate Speech</option>
                  <option value="spam">Spam, Fraud, Scams or Advertising</option>
                  <option value="other">Other Violation</option>
                </select>
              </div>

              <div>
                <label htmlFor="details" className="block text-xs font-bold text-slate-300 mb-2">
                  Details / Context
                </label>
                <textarea
                  id="details"
                  required
                  rows={4}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all text-sm resize-none"
                  placeholder="Describe the incident (e.g. what did they do/say on camera or text?)"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-red-600 hover:bg-red-700 text-sm font-bold text-white flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/10"
              >
                <Send className="w-4 h-4" />
                Submit Report
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
