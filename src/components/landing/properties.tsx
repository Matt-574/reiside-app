import { Search } from 'lucide-react';
import PropertyCard from './property-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Property } from '@/lib/types';

const Properties = () => {
  const properties: Property[] = [
    {
      id: '1',
      title: 'Alicante',
      description: 'Piso luminoso en centro ciudad, ideal para alquiler larga estancia.',
      price: '58.000 €',
      rent: '12%',
      imageUrl: PlaceHolderImages.find(p => p.id === 'property-1')?.imageUrl || '',
      imageHint: PlaceHolderImages.find(p => p.id === 'property-1')?.imageHint || '',
      tag: 'NUEVO',
    },
    {
      id: '2',
      title: 'Madrid',
      description: 'Apartamento tipo loft reformado en zona de alta demanda.',
      price: '110.000 €',
      rent: '10%',
      imageUrl: PlaceHolderImages.find(p => p.id === 'property-2')?.imageUrl || '',
      imageHint: PlaceHolderImages.find(p => p.id === 'property-2')?.imageHint || '',
      tag: 'PREMIUM',
    },
    {
      id: '3',
      title: 'Barcelona',
      description: 'Estudio en zona alta, perfecto para alquiler corporativo.',
      price: '95.000 €',
      rent: '11%',
      imageUrl: PlaceHolderImages.find(p => p.id === 'property-3')?.imageUrl || '',
      imageHint: PlaceHolderImages.find(p => p.id === 'property-3')?.imageHint || '',
    },
    {
      id: '4',
      title: 'Valencia',
      description: 'Apartamento costero con licencia turística en trámite.',
      price: '75.000 €',
      rent: '13%',
      imageUrl: PlaceHolderImages.find(p => p.id === 'property-4')?.imageUrl || '',
      imageHint: PlaceHolderImages.find(p => p.id === 'property-4')?.imageHint || '',
      tag: 'OPORTUNIDAD',
    },
  ];

  return (
    <section className="bg-muted px-[10%] py-16 text-center">
      <h3 className="mb-4 text-3xl font-semibold uppercase tracking-wider text-secondary">
        Propiedades para invertir
      </h3>
      <div className="relative mx-auto mb-10 max-w-md">
        <Input
          type="text"
          placeholder="Buscar por ciudad, zona o precio..."
          className="rounded-full px-6 py-6 shadow-sm"
        />
        <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {properties.map((prop) => (
          <PropertyCard key={prop.id} property={prop} />
        ))}
      </div>

      <Button
        variant="outline"
        className="rounded-full border-2 border-primary px-12 py-6 text-sm font-bold text-primary hover:bg-primary hover:text-white"
      >
        VER MÁS PISOS
      </Button>
    </section>
  );
};

export default Properties;
