'use client';

import Link from 'next/link';
import { Linkedin, Instagram, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';

const Footer = () => {
  const socialLinks = [
    { icon: Linkedin, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Facebook, href: '#' },
  ];

  return (
    <footer className="bg-primary px-[10%] py-20 text-white">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div className="footer-left">
          <h4 className="text-2xl font-semibold mb-4">¿Tienes alguna duda?</h4>
          <p className="text-gray-400 mb-8 text-sm">
            Estamos para solucionarla. Déjanos tus datos.
          </p>
          <form className="space-y-4">
            <Input type="text" placeholder="Tu Nombre" className="bg-white/10 border-0 text-white placeholder:text-gray-400 focus:bg-white/20" />
            <Input type="email" placeholder="Tu Email" className="bg-white/10 border-0 text-white placeholder:text-gray-400 focus:bg-white/20" />
            <Textarea placeholder="¿En qué podemos ayudarte?" className="bg-white/10 border-0 text-white placeholder:text-gray-400 focus:bg-white/20" />
            <Button
              type="button"
              className="bg-secondary px-10 py-6 uppercase tracking-wider text-xs font-bold hover:bg-secondary/80"
              onClick={() => alert('Mensaje enviado (simulación)')}
            >
              Contactar Ahora
            </Button>
          </form>
        </div>

        <div className="footer-right flex flex-col items-center justify-center text-center lg:border-l lg:border-white/10 lg:pl-20">
          <Link href="/">
            <Image
              src="/16.png"
              alt="Logo"
              width={200}
              height={60}
              className="mb-6"
            />
          </Link>

          <Button asChild className="rounded-full bg-white px-6 py-5 text-xs font-bold uppercase tracking-wider text-primary transition-transform hover:scale-105 hover:shadow-2xl mt-5">
            <Link href="/login">Únete al Club</Link>
          </Button>

          <div className="mt-12 text-center">
            <p className="mb-4 text-xs text-gray-400">SÍGUENOS EN REDES</p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:bg-secondary hover:border-secondary hover:text-white"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
