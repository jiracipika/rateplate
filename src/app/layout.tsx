import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rateplate',
  description: 'Instagram for plating. Rate restaurants on the artistry of their food presentation. A chef-centric, visually obsessive community for people who eat with their eyes first.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ minHeight: '100vh', background: 'var(--ios-bg)', color: 'var(--ios-label)', transition: 'background 0.3s, color 0.3s' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
