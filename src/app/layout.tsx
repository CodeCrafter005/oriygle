import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: 'Oriygle - Connect with Odia People Around the World',
  description: 'Oriygle is a safe, premium random video and text chat platform designed specifically for Odia-speaking adults. Connect with fellow Odias worldwide instantly.',
  keywords: 'Odia chat, video chat, Odisha connection, Omegle alternative, Odia video call, Bhubaneswar chat, Sambalpur chat, Cuttack chat',
  authors: [{ name: 'Oriygle Team' }],
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Oriygle - Connect with Odia People Around the World',
    description: 'Safe, premium random video and text chat platform for the global Odia-speaking community.',
    url: 'https://oriygle.com',
    siteName: 'Oriygle',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'Oriygle Logo',
      },
    ],
    locale: 'or_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-bg-dark text-slate-100 antialiased font-sans selection:bg-primary-orange/30 selection:text-white">
        <Navbar />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
