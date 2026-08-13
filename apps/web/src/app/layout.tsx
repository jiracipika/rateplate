import type { Metadata } from 'next';
import './globals.css';
import AppTransitionShell from '@/components/app-transition-shell';

export const metadata: Metadata = {
  title: 'Rateplate',
  description: 'Instagram for plating. Rate restaurants on the artistry of their food presentation. A chef-centric, visually obsessive community for people who eat with their eyes first.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><AppTransitionShell>{children}</AppTransitionShell></body>
    </html>
  );
}
