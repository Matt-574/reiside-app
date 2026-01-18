'use client';

import { Button } from "@/components/ui/button";

const SelectorBar = () => {
  return (
    <div className="-mt-10 flex flex-col items-center justify-center gap-5 px-5 md:flex-row md:gap-10">
      <Button
        variant="ghost"
        className="h-auto min-w-[280px] rounded-full border-2 border-white bg-primary/90 px-10 py-4.5 text-base font-semibold text-white shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-primary"
        onClick={() => alert('Ir a Vender Propiedad')}
      >
        Quiero vender mi propiedad
      </Button>
      <Button
        variant="ghost"
        className="h-auto min-w-[280px] rounded-full border-2 border-white bg-primary/90 px-10 py-4.5 text-base font-semibold text-white shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-primary"
        onClick={() => alert('Ir a Invertir')}
      >
        Quiero invertir
      </Button>
    </div>
  );
};

export default SelectorBar;
