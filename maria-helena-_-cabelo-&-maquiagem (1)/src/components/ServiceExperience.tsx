import { EXPERIENCE_FEATURES } from '../data/siteData';
import { Heart, Clock, Compass, Sparkles } from 'lucide-react';

export default function ServiceExperience() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'f1':
        return <Heart className="w-5 h-5 text-[#B89A5E]" />;
      case 'f2':
        return <Clock className="w-5 h-5 text-[#B89A5E]" />;
      case 'f3':
        return <Compass className="w-5 h-5 text-[#B89A5E]" />;
      case 'f4':
        return <Sparkles className="w-5 h-5 text-[#B89A5E]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#B89A5E]" />;
    }
  };

  return (
    <section id="experiencia" className="py-20 lg:py-28 bg-[#F8F5EF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
          Diferencial Humano
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#312A25] tracking-tight mb-4">
          Um atendimento feito com cuidado
        </h2>

        <p className="text-base sm:text-lg text-[#312A25]/80 max-w-2xl mx-auto leading-relaxed mb-14">
          Cada atendimento é realizado de forma próxima e personalizada, respeitando o estilo, o momento e as expectativas de cada cliente.
        </p>

        {/* 4 Characteristics list in a clean horizontal/grid layout without heavy card borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
          {EXPERIENCE_FEATURES.map((feature) => (
            <div key={feature.id} className="flex items-start gap-4 p-2">
              <div className="p-2.5 rounded-full bg-[#FFFFFF] border border-[#E9E1D5] shrink-0 mt-0.5">
                {getIcon(feature.id)}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#312A25] mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#312A25]/75 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
