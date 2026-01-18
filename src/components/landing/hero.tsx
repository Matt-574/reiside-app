import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative flex h-[600px] flex-col items-center justify-center bg-primary/70 text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover -z-10"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary/60" />
      <div className="relative z-10 pt-16">
        <h1 className="text-5xl font-light tracking-wide md:text-6xl">
          Invierte en Real Estate
        </h1>
        <h2 className="mt-2 text-4xl font-bold md:text-5xl">
          Tu plataforma más confiable
        </h2>
        <Link href="/login" className='mt-10 block'>
          <Button
            size="lg"
            className="mt-10 rounded-full bg-white px-10 py-7 text-sm font-bold uppercase tracking-wider text-primary transition-transform hover:scale-105 hover:shadow-2xl"
          >
            Regístrate gratis
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
