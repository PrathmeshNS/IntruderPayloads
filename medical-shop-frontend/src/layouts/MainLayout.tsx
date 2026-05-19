import { Link, NavLink } from 'react-router-dom';
import { ReactNode } from 'react';
import { Footer } from '@/sections/Footer';

const links = ['/', '/shop', '/categories', '/about', '/contact', '/cart', '/wishlist'];

export const MainLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-midnight bg-aurora text-white">
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold text-cyanGlow">MediNova</Link>
        <div className="flex gap-4 text-sm">
          {links.map((l) => <NavLink key={l} to={l} className="hover:text-cyanGlow">{l === '/' ? 'home' : l.slice(1)}</NavLink>)}
        </div>
      </nav>
    </header>
    <main>{children}</main>
    <Footer />
  </div>
);
