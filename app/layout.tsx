import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bhavana Kalbande | Academic & Research Portfolio',
  description: 'Academic and research portfolio of Bhavana Kalbande, Assistant Professor.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
