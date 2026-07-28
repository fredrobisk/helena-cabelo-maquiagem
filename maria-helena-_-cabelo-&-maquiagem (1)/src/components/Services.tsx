import { SERVICE_GROUPS } from '../data/siteData';
import { Check } from 'lucide-react';

export default function Services() {
  return (
    <section id="servicos" className="py-20 lg:py-28 bg-[#F8F5EF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
            Especialidades
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#312A25] tracking-tight">
            Serviços &amp; Especialidades
          </h2>
        </div>

        {/* 3 Broad Editorial Blocks */}
        <div className="space-y-16 lg:space-y-24">
          {SERVICE_GROUPS.map((group, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={group.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs border border-[#E9E1D5]"
              >
                {/* Photo */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E9E1D5]">
                    <img
                      src={group.imageUrl}
                      alt={group.altText}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-7 flex flex-col justify-center ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#312A25] mb-3">
                    {group.title}
                  </h3>
                  
                  <p className="text-base text-[#312A25]/80 leading-relaxed mb-6">
                    {group.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E9E1D5]">
                    {group.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#312A25]">
                        <span className="w-4 h-4 rounded-full bg-[#F8F5EF] text-[#B89A5E] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
