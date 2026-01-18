import Image from 'next/image';
import { Coins, LineChart } from 'lucide-react';
import type { Property } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-52 w-full">
          <Image
            src={property.imageUrl}
            alt={property.title}
            data-ai-hint={property.imageHint}
            fill
            className="object-cover"
          />
          {property.tag && (
            <Badge variant="secondary" className="absolute right-4 top-4 bg-secondary text-secondary-foreground">
              {property.tag}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-grow flex-col p-6">
        <div className="mb-4 flex justify-between border-b pb-4 text-xs font-bold text-gray-500">
          <span className="flex items-center gap-1.5">
            <Coins className="h-4 w-4 text-accent" /> {property.price}
          </span>
          <span className="flex items-center gap-1.5">
            <LineChart className="h-4 w-4 text-accent" /> {property.rent} Rent.
          </span>
        </div>
        <CardTitle className="text-xl font-extrabold text-primary">{property.title}</CardTitle>
        <CardDescription className="mt-1 flex-grow text-base text-gray-600">
          {property.description}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          variant="outline"
          className="w-full rounded-full border-secondary text-secondary hover:bg-secondary hover:text-white"
        >
          QUIERO INVERTIR
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PropertyCard;
