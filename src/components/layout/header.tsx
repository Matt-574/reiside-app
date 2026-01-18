import { Layers } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Header = () => {
  const navLinks = [
    { href: '#', label: 'Inicio' },
    { href: '#', label: 'Servicios' },
    { href: '#', label: 'Sobre nosotros' },
    { href: '#', label: 'Blog' },
    { href: '#', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-background px-[5%] py-4 shadow-md">
      <Link href="/" className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tighter text-primary">
        <Layers className="h-6 w-6 text-secondary" />
        <span>REISIDE</span>
      </Link>
      <nav className="hidden lg:block">
        <ul className="flex gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="text-sm font-medium text-gray-600 hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link href="/login">
        <Button className="bg-secondary text-white font-semibold hover:bg-primary">
          LOGIN
        </Button>
      </Link>
    </header>
  );
};

export default Header;
