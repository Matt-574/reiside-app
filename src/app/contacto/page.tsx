'use client'

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ContactoPage() {
    const mapImage = PlaceHolderImages.find(p => p.id === 'map-placeholder')?.imageUrl || '';
    const mapImageHint = PlaceHolderImages.find(p => p.id === 'map-placeholder')?.imageHint || '';
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary/10 py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl">
              Contacto
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              ¿Tienes una pregunta o quieres empezar a invertir? Estamos aquí para ayudarte.
            </p>
          </div>
        </section>

        <section className="py-24 px-[10%]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                <Card>
                    <CardContent className="p-8">
                        <h2 className="text-2xl font-bold text-primary mb-6">Envíanos un mensaje</h2>
                        <form className="space-y-6">
                            <Input type="text" placeholder="Tu Nombre" className="bg-muted focus:bg-background" />
                            <Input type="email" placeholder="Tu Email" className="bg-muted focus:bg-background" />
                            <Input type="text" placeholder="Asunto" className="bg-muted focus:bg-background" />
                            <Textarea placeholder="Tu Mensaje..." className="min-h-[150px] bg-muted focus:bg-background" />
                            <Button
                                type="button"
                                size="lg"
                                className="w-full bg-secondary hover:bg-primary"
                                onClick={() => alert('Mensaje enviado (simulación)')}
                            >
                                Enviar Mensaje
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-semibold text-primary flex items-center gap-3 mb-2">
                           <MapPin className="h-6 w-6 text-accent" /> Dirección
                        </h3>
                        <p className="text-muted-foreground">Paseo de la Castellana, 95, 28046 Madrid, España</p>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold text-primary flex items-center gap-3 mb-2">
                           <Phone className="h-6 w-6 text-accent" /> Teléfono
                        </h3>
                        <p className="text-muted-foreground">+34 919 03 35 15</p>
                    </div>
                     <div>
                        <h3 className="text-xl font-semibold text-primary flex items-center gap-3 mb-2">
                           <Mail className="h-6 w-6 text-accent" /> Email
                        </h3>
                        <p className="text-muted-foreground">contacto@reiside.com</p>
                    </div>
                    <div className="relative h-64 w-full rounded-lg overflow-hidden mt-8 shadow-md">
                         <Image
                            src={mapImage}
                            alt="Ubicación en mapa"
                            data-ai-hint={mapImageHint}
                            fill
                            className="object-cover"
                         />
                    </div>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
