import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Calendar, User } from "lucide-react";

// Dummy data fetching function
const getPostData = async (slug: string) => {
    const blogPosts = [
         {
            slug: '5-claves-para-invertir-en-bienes-raices-en-2024',
            title: '5 Claves para Invertir en Bienes Raíces en 2024',
            description: 'El mercado inmobiliario está en constante cambio. Descubre las estrategias clave para asegurar una inversión rentable este año.',
            imageId: 'blog-1',
            author: 'Alejandro Pérez',
            date: '15 de Julio, 2024',
            content: `
<p class="mb-4">La inversión en bienes raíces sigue siendo una de las formas más sólidas y rentables de construir patrimonio a largo plazo. Sin embargo, el mercado de 2024 presenta desafíos y oportunidades únicas que requieren un enfoque estratégico. A continuación, desglosamos cinco claves fundamentales que todo inversor debe considerar este año.</p>

<h3 class="text-2xl font-bold text-primary mt-8 mb-4">1. Investigación Exhaustiva del Mercado Local</h3>
<p class="mb-4">Antes de cualquier adquisición, es crucial realizar un análisis profundo del mercado local. Esto no solo incluye precios promedio y tendencias de valoración, sino también factores demográficos, desarrollo de infraestructuras (nuevas líneas de transporte, colegios, centros comerciales), y planes urbanísticos. Una zona en crecimiento puede ofrecer una mayor revalorización a largo plazo.</p>

<h3 class="text-2xl font-bold text-primary mt-8 mb-4">2. El Poder del "Value-Add"</h3>
<p class="mb-4">Buscar propiedades infravaloradas con potencial para "añadir valor" (value-add) es una estrategia ganadora. Esto puede implicar desde una simple reforma estética hasta una renovación integral o incluso un cambio de uso. Una propiedad renovada no solo se alquila o vende por más, sino que también atrae a un perfil de inquilino o comprador de mayor calidad.</p>

<h3 class="text-2xl font-bold text-primary mt-8 mb-4">3. Diversificación Inteligente</h3>
<p class="mb-4">No pongas todos los huevos en la misma cesta. Diversificar no solo significa invertir en diferentes ciudades, sino también en distintos tipos de activos: residencial para alquiler a largo plazo, apartamentos turísticos, coliving, etc. Cada tipo de activo tiene su propio ciclo y nivel de riesgo, lo que permite equilibrar tu cartera.</p>

<h3 class="text-2xl font-bold text-primary mt-8 mb-4">4. Entender la Financiación y los Costes</h3>
<p class="mb-4">Las condiciones de financiación han cambiado. Es vital tener una pre-aprobación hipotecaria y entender todos los costes asociados: impuestos (ITP, plusvalía), gastos de notaría, registro, y los costes de mantenimiento y comunidad. Un cálculo preciso del ROI (Retorno de la Inversión) y del cash flow mensual es innegociable.</p>

<h3 class="text-2xl font-bold text-primary mt-8 mb-4">5. Apalancarse en la Tecnología y los Expertos</h3>
<p class="mb-4">Plataformas como REISIDE simplifican el proceso, ofreciendo data-driven insights y acceso a oportunidades verificadas. Además, contar con un equipo de expertos (agentes inmobiliarios, abogados, arquitectos) es fundamental para navegar la complejidad del mercado y tomar decisiones informadas. No subestimes el valor de un buen asesoramiento.</p>
`
        },
    ];
    // This is a simplified version. In a real app, you would fetch only the relevant post.
    return blogPosts.find(p => p.slug === slug) || blogPosts[0];
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await getPostData(params.slug);

    if (!post) {
        return (
            <div className="flex min-h-screen flex-col bg-background">
                <Header />
                <main className="flex-grow flex items-center justify-center text-center">
                    <div>
                        <h1 className="text-4xl font-bold">Post no encontrado</h1>
                        <p className="mt-4">Lo sentimos, la entrada del blog que buscas no existe.</p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }
    
    const imageUrl = PlaceHolderImages.find(p => p.id === post.imageId)?.imageUrl || '';
    const imageHint = PlaceHolderImages.find(p => p.id === post.imageId)?.imageHint || '';


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <article>
            <header className="relative h-[450px]">
                 <Image
                    src={imageUrl}
                    alt={post.title}
                    data-ai-hint={imageHint}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10 h-full flex flex-col justify-end text-white pb-16">
                   <div className="container mx-auto px-4 max-w-4xl">
                     <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                        {post.title}
                     </h1>
                     <div className="flex items-center gap-6 mt-4 text-lg">
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            <span>{post.date}</span>
                        </div>
                     </div>
                   </div>
                </div>
            </header>
            <div className="max-w-4xl mx-auto py-16 px-4">
              <div
                className="text-lg text-muted-foreground space-y-6"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

// Generate static paths for blog posts
export async function generateStaticParams() {
    const blogPosts = [
        { slug: '5-claves-para-invertir-en-bienes-raices-en-2024' },
        { slug: 'house-flipping-vs-alquiler-tradicional' },
        { slug: 'la-importancia-de-la-ubicacion-en-real-estate' }
    ];

    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}
