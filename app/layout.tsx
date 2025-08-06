import './globals.css';
import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit'
});

export const metadata: Metadata = {
  title: 'JurisLPO - Premier Legal Process Outsourcing',
  description: 'Precision Legal Outsourcing. Engineered for Tomorrow. Global expertise and operational excellence for modern U.S. enterprises.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${outfit.variable}`}>{children}</body>
    </html>
  );
}