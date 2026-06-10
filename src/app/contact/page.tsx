'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate contact form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 800);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Info Column */}
        <div className="lg:col-span-2 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">Contact Us</h1>
            <p className="text-text-muted text-sm mb-8 leading-relaxed">
              Have questions, feedback, or need help with a moderation issue? Reach out to the Oriygle team. We generally respond within 24-48 hours.
            </p>

            <div className="space-y-6 text-slate-300">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-orange/10 flex items-center justify-center text-primary-orange">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-text-muted">Email Support</h4>
                  <p className="text-sm font-semibold text-white">support@oriygle.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple-light">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-text-muted">Location</h4>
                  <p className="text-sm font-semibold text-white">Bhubaneswar, Odisha, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 glass rounded-2xl border border-white/5 hidden lg:block">
            <h4 className="text-xs font-bold text-primary-orange mb-2">Want to Report Abuse?</h4>
            <p className="text-xs text-text-muted mb-4">
              If you experienced guideline violations or harassment, please use our abuse report page directly.
            </p>
            <a href="/report" className="text-xs font-bold text-white hover:text-primary-orange flex items-center gap-1">
              Go to Report Abuse &rarr;
            </a>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-3">
          <div className="glass p-8 rounded-3xl border border-white/5">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-sm text-text-muted max-w-sm mb-6">
                  Thank you for reaching out. The Oriygle support team will review your message shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-bg-light hover:bg-slate-800 text-xs font-semibold text-white transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all text-sm"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all text-sm"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all text-sm resize-none"
                    placeholder="Write your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-orange to-primary-orange-hover hover:from-primary-orange-hover hover:to-orange-600 text-sm font-bold text-white flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
