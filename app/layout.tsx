import type { ReactNode } from 'react';
import './globals.css';

export const metadata = { title: 'Ferdian', description: 'Programmer dan cyber security' };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="id"><body>{children}</body></html>;
}
