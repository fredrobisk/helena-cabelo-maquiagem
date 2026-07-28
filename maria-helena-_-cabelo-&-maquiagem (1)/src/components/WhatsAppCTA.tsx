import { MessageCircle, Instagram } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export default function WhatsAppCTA() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F5EF] border-t border-[#E9E1D5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#312A25] tracking-tight mb-4">
          Vamos cuidar do seu próximo visual?
        </h2>

        <p className="text-base sm:text-lg text-[#312A25]/80 max-w-xl mx-auto leading-relaxed mb-10">
          Entre em contato para consultar horários, serviços e disponibilidade.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#B89A5E] hover:bg-[#a3864f] text-white text-base font-medium px-8 py-4 rounded-full shadow-xs hover:shadow-md transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Agendar pelo WhatsApp</span>
          </a>

          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#312A25]/20 hover:border-[#B89A5E] text-[#312A25] hover:text-[#B89A5E] text-base font-medium px-8 py-4 rounded-full transition-all duration-200"
          >
            <Instagram className="w-5 h-5 text-[#B89A5E]" />
            <span>Ver Instagram</span>
          </a>
        </div>

      </div>
    </section>
  );
}
