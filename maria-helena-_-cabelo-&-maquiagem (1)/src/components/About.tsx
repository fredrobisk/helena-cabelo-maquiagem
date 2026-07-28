interface AboutProps {
  aboutImage: string;
}

export default function About({ aboutImage }: AboutProps) {
  const validImage = aboutImage && aboutImage.trim() !== ''
    ? aboutImage
    : 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85';

  return (
    <section id="sobre" className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image side */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xs bg-[#E9E1D5]">
                <img
                  src={validImage}
                  alt="Maria Helena atendendo cliente com carinho e dedicação"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] mb-2">
              Sobre a Profissional
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#312A25] mb-6 tracking-tight">
              Uma história construída com dedicação
            </h2>

            <div className="space-y-4 text-base text-[#312A25]/85 leading-relaxed mb-8">
              <p>
                Maria Helena Martins de Oliveira iniciou sua trajetória profissional atendendo em casa e transformou o interesse pela beleza em uma profissão.
              </p>
              <p>
                Ao longo dos anos, aperfeiçoou suas técnicas por meio de cursos nas áreas de cabelo, maquiagem e barbearia. Também adquiriu experiência trabalhando em diferentes ambientes profissionais.
              </p>
              <p>
                Hoje, com 18 anos de experiência, atende no D’Beauty Estúdio, em Caçapava do Sul, oferecendo um trabalho reconhecido pelo cuidado, carisma, pontualidade e atenção às necessidades de cada cliente.
              </p>
            </div>

            {/* Simple discrete line below text */}
            <div className="pt-6 border-t border-[#E9E1D5]">
              <p className="text-sm font-medium text-[#B89A5E] tracking-wide">
                Experiência • Atendimento acolhedor • Cuidado em cada detalhe
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
