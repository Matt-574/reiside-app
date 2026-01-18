import { Home, Briefcase, Umbrella, GraduationCap, Users } from 'lucide-react';

const AssetTypes = () => {
  const assetTypes = [
    { icon: Home, label: 'Tradicional' },
    { icon: Briefcase, label: 'Turístico' },
    { icon: Umbrella, label: 'Vacacional' },
    { icon: GraduationCap, label: 'Estudiantes' },
    { icon: Users, label: 'Coliving' },
  ];

  return (
    <section className="px-[10%] py-16 text-center">
      <h3 className="text-3xl font-semibold uppercase tracking-wider text-secondary">
        Tipos de activos en rentabilidad
      </h3>
      <p className="mb-10 -mt-1 text-gray-500">
        Despreocúpate, nosotros nos encargamos de todo
      </p>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {assetTypes.map((asset) => (
          <div
            key={asset.label}
            className="cursor-pointer rounded-2xl border border-gray-200 p-8 transition-all duration-300 hover:border-secondary hover:shadow-lg"
          >
            <asset.icon className="mx-auto mb-4 h-10 w-10 text-secondary" />
            <p className="text-sm font-bold uppercase text-primary">
              {asset.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AssetTypes;
