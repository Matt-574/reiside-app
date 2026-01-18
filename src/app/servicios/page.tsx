import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Building, KeyRound, TrendingUp, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServiciosPage() {
  const services = [
    {
      icon: TrendingUp,
      title: "Análisis de Mercado",
      description: "Identificamos oportunidades de inversión únicas con alto potencial de revalorización y rentabilidad a través de un exhaustivo análisis del mercado inmobiliario.",
    },
    {
      icon: Building,
      title: "Adquisición de Activos",
      description: "Gestionamos todo el proceso de compra, desde la negociación hasta la firma, asegurando las mejores condiciones y una transacción segura y transparente.",
    },
    {
      icon: Wrench,
      title: "Gestión de Reformas",
      description: "Coordinamos y supervisamos proyectos de renovación y reforma integral para maximizar el valor del activo, optimizando diseño, calidad y presupuesto.",
    },
    {
      icon: KeyRound,
      title: "Puesta en Rentabilidad",
      description: "Nos encargamos de la comercialización y gestión del alquiler, ya sea tradicional, turístico o corporativo, para asegurar un flujo de ingresos constante y optimizado.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary/10 py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl">
              Nuestros Servicios
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Soluciones integrales para el inversor inmobiliario. Nos encargamos de todo el ciclo de la inversión para que tú solo te preocupes de la rentabilidad.
            </p>
          </div>
        </section>

        <section className="py-24 px-[10%]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service) => (
              <Card key={service.title} className="flex flex-col items-center text-center p-6 transition-all hover:shadow-lg hover:-translate-y-1">
                <CardHeader className="p-0">
                  <div className="bg-secondary/10 p-4 rounded-full mb-4 inline-block">
                    <service.icon className="h-10 w-10 text-secondary" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-muted px-[10%] py-20 text-center">
            <h2 className="text-3xl font-bold text-secondary">¿Listo para empezar a invertir?</h2>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
              Contacta con nuestro equipo de expertos y da el primer paso hacia tu libertad financiera.
            </p>
            <Button asChild size="lg" className="mt-8 bg-secondary hover:bg-primary">
                <Link href="/contacto">Contactar Ahora</Link>
            </Button>
        </section>
      </main>
      <Footer />
    </div>
  );
}
