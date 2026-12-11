import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Andika Muhammad Nur Kholiq - Portfolio',
  description: 'Portfolio profesional Electrical Engineer & Software Developer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}