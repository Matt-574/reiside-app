const HowItWorks = () => {
  const steps = [
    {
      num: '01',
      title: 'Búsqueda',
      description: 'Identificamos propiedades infravaloradas con alto potencial.',
    },
    {
      num: '02',
      title: 'Estudio',
      description: 'Análisis arquitectónico y viabilidad financiera detallada.',
    },
    {
      num: '03',
      title: 'Inversión',
      description: 'Presentación exclusiva a nuestra red de inversores.',
    },
    {
      num: '04',
      title: 'Reforma',
      description: 'Renovación integral y renderizado para maximizar valor.',
    },
    {
      num: '05',
      title: 'Venta',
      description: 'Comercialización rápida para retorno de inversión.',
    },
  ];

  return (
    <section className="px-[10%] py-16 text-center">
      <h3 className="mb-12 inline-block text-3xl font-semibold uppercase tracking-wider text-secondary">
        ¿Cómo funcionamos?
      </h3>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
        {steps.map((step) => (
          <div key={step.num} className="group flex flex-col items-center">
            <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border-4 border-secondary border-t-primary bg-background text-2xl font-extrabold text-secondary shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:border-primary group-hover:text-primary">
              {step.num}
            </div>
            <h4 className="mb-2 text-sm font-bold uppercase text-primary">
              {step.title}
            </h4>
            <p className="px-2 text-sm leading-tight text-gray-600">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
