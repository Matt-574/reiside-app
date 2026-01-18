import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function SobreNosotrosPage() {
    const team = [
        {
            name: "Alejandro Pérez",
            role: "CEO & Fundador",
            avatarId: "team-1"
        },
        {
            name: "Sofía García",
            role: "Directora de Inversiones",
            avatarId: "team-2"
        },
        {
            name: "Javier Rodríguez",
            role: "Jefe de Proyectos",
            avatarId: "team-3"
        },
    ];

    const values = [
        "Transparencia radical",
        "Compromiso con la rentabilidad",
        "Innovación constante",
        "Excelencia en cada detalle",
    ];

    const heroImage = PlaceHolderImages.find(p => p.id === 'about-hero')?.imageUrl || '';
    const heroImageHint = PlaceHolderImages.find(p => p.id === 'about-hero')?.imageHint || '';


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="relative h-[400px] flex items-center justify-center text-white">
            <Image src={heroImage} alt="Nuestro equipo" data-ai-hint={heroImageHint} fill className="object-cover" />
            <div className="absolute inset-0 bg-primary/70" />
            <div className="relative z-10 text-center">
                <h1 className="text-4xl font-bold md:text-5xl">Sobre REISIDE</h1>
                <p className="mt-2 text-lg md:text-xl max-w-2xl">Revolucionando la inversión inmobiliaria con datos, transparencia y expertise.</p>
            </div>
        </section>

        <section className="py-24 px-[10%]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-secondary mb-4">Nuestra Misión</h2>
                    <p className="text-muted-foreground text-lg mb-6">
                        Democratizar el acceso a la inversión inmobiliaria de alta rentabilidad, ofreciendo oportunidades verificadas y un proceso simplificado a través de nuestra plataforma tecnológica. Creemos que todos merecen la oportunidad de construir patrimonio a través del sector inmobiliario.
                    </p>
                    <p className="text-muted-foreground text-lg">
                        Conectamos a inversores con propiedades de alto potencial que de otro modo serían inaccesibles, gestionando todo el ciclo de vida de la inversión para maximizar los retornos y minimizar los riesgos.
                    </p>
                </div>
                 <div>
                    <Card>
                        <CardContent className="p-8">
                             <h3 className="text-2xl font-bold text-primary mb-6">Nuestros Valores</h3>
                             <ul className="space-y-4">
                                {values.map(value => (
                                    <li key={value} className="flex items-center gap-3">
                                        <CheckCircle className="h-6 w-6 text-accent" />
                                        <span className="text-lg text-muted-foreground">{value}</span>
                                    </li>
                                ))}
                             </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        <section className="bg-muted py-24 px-[10%] text-center">
             <h2 className="text-3xl font-bold text-secondary mb-12">Conoce a Nuestro Equipo</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
                {team.map(member => {
                    const avatarUrl = PlaceHolderImages.find(p => p.id === member.avatarId)?.imageUrl || '';
                    const avatarHint = PlaceHolderImages.find(p => p.id === member.avatarId)?.imageHint || '';
                    return (
                        <div key={member.name} className="flex flex-col items-center">
                            <Avatar className="h-32 w-32 mb-4 border-4 border-secondary">
                                <AvatarImage src={avatarUrl} alt={member.name} data-ai-hint={avatarHint} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <h4 className="text-xl font-semibold text-primary">{member.name}</h4>
                            <p className="text-accent">{member.role}</p>
                        </div>
                    )
                })}
             </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
