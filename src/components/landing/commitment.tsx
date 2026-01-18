import { ThumbsUp, Shield, Search } from 'lucide-react';

const Commitment = () => {
  const commitments = [
    {
      icon: ThumbsUp,
      title: 'FÁCIL',
      description: 'Todo el proceso simplificado en una sola plataforma.',
    },
    {
      icon: Shield,
      title: 'SEGURO',
      description: 'Inversiones verificadas y auditadas legalmente.',
    },
    {
      icon: Search,
      title: 'TRANSPARENTE',
      description: 'Sin letra pequeña, acceso total a métricas.',
    },
  ];

  return (
    <section className="bg-muted px-[10%] py-16 text-center">
      <h3 className="mb-12 text-3xl font-semibold uppercase tracking-wider text-secondary">
        Nuestro compromiso
      </h3>
      <div className="flex flex-wrap justify-center gap-12 md:gap-20">
        {commitments.map((item) => (
          <div key={item.title} className="group w-40 text-center">
            <div className="mx-auto mb-5 flex h-32 w-32 items-center justify-center rounded-full bg-background transition-all duration-300 group-hover:rotate-12 group-hover:bg-secondary">
              <item.icon className="h-14 w-14 text-secondary transition-colors duration-300 group-hover:text-white" />
            </div>
            <h4 className="mb-1 text-lg font-extrabold text-primary">
              {item.title}
            </h4>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Commitment;
