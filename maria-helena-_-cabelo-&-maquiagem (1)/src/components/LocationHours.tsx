import { MapPin, Calendar, Clock, Car } from 'lucide-react';

export default function LocationHours() {
  return (
    <section id="localizacao" className="py-20 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
            Atendimento
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#312A25] tracking-tight">
            Localização e Horários
          </h2>
        </div>

        <div className="bg-[#F8F5EF] rounded-2xl p-8 sm:p-10 border border-[#E9E1D5] grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Location Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#312A25]">
                  D’Beauty Estúdio
                </h3>
                <p className="text-sm text-[#312A25]/80 mt-1">
                  Caçapava do Sul — Rio Grande do Sul
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#312A25]">
                  Atendimento Externo
                </h3>
                <p className="text-sm text-[#312A25]/80 mt-1">
                  Possibilidade de deslocamento para outras cidades mediante disponibilidade e orçamento.
                </p>
              </div>
            </div>
          </div>

          {/* Working Hours Info */}
          <div className="space-y-6 pt-6 md:pt-0 border-t md:border-t-0 md:border-l border-[#E9E1D5] md:pl-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#312A25]">
                  Atendimento
                </h3>
                <p className="text-sm text-[#312A25]/80 mt-1">
                  Segunda a sábado, em horário comercial, mediante agendamento.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#FFFFFF] rounded-full border border-[#E9E1D5] shrink-0 text-[#B89A5E]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#312A25]">
                  Domingos
                </h3>
                <p className="text-sm text-[#312A25]/80 mt-1">
                  Sem atendimento.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
