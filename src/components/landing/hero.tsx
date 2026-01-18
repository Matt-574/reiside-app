import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative flex h-[600px] flex-col items-center justify-center overflow-hidden text-center text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute left-1/2 top-1/2 -z-10 min-h-full w-auto min-w-full max-w-none -translate-x-1/2 -translate-y-1/2"
      >
        <source
          src="https://videos.pexels.com/video-files/8449749/8449749-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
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
