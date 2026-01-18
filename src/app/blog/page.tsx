import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
    const blogPosts = [
        {
            slug: '5-claves-para-invertir-en-bienes-raices-en-2024',
            title: '5 Claves para Invertir en Bienes Raíces en 2024',
            description: 'El mercado inmobiliario está en constante cambio. Descubre las estrategias clave para asegurar una inversión rentable este año.',
            imageId: 'blog-1',
            author: 'Alejandro Pérez',
            date: '15 de Julio, 2024'
        },
        {
            slug: 'house-flipping-vs-alquiler-tradicional',
            title: 'House Flipping vs. Alquiler Tradicional: ¿Cuál es mejor?',
            description: 'Analizamos los pros y contras de dos de las estrategias de inversión inmobiliaria más populares. ¿Cuál se adapta mejor a tu perfil?',
            imageId: 'blog-2',
            author: 'Sofía García',
            date: '02 de Julio, 2024'
        },
        {
            slug: 'la-importancia-de-la-ubicacion-en-real-estate',
            title: 'La importancia de la ubicación en Real Estate',
            description: 'El mantra "ubicación, ubicación, ubicación" sigue siendo el rey. Te explicamos cómo analizar una zona para maximizar tu inversión.',
            imageId: 'blog-3',
            author: 'Javier Rodríguez',
            date: '25 de Junio, 2024'
        }
    ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
         <section className="bg-primary/10 py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl">
              Nuestro Blog
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Análisis, tendencias y consejos del sector inmobiliario para inversores.
            </p>
          </div>
        </section>

        <section className="py-24 px-[10%]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map(post => {
                    const imageUrl = PlaceHolderImages.find(p => p.id === post.imageId)?.imageUrl || '';
                    const imageHint = PlaceHolderImages.find(p => p.id === post.imageId)?.imageHint || '';

                    return (
                        <Card key={post.slug} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                             <CardHeader className="p-0">
                                <Link href={`/blog/${post.slug}`} className="block relative h-52 w-full">
                                    <Image
                                        src={imageUrl}
                                        alt={post.title}
                                        data-ai-hint={imageHint}
                                        fill
                                        className="object-cover"
                                    />
                                </Link>
                            </CardHeader>
                            <CardContent className="p-6 flex-grow flex flex-col">
                                <CardTitle className="text-xl font-semibold text-primary mb-2">
                                     <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                </CardTitle>
                                <CardDescription className="flex-grow">{post.description}</CardDescription>
                                <p className="text-sm text-muted-foreground mt-4">{post.author} - {post.date}</p>
                            </CardContent>
                             <CardFooter className="p-6 pt-0">
                                <Button asChild variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white">
                                    <Link href={`/blog/${post.slug}`}>Leer más <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
