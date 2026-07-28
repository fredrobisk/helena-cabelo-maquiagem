import { SITE_INFO } from '../data/siteData';

interface FooterProps {
  onOpenPhotoManager: () => void;
}

export default function Footer({ onOpenPhotoManager }: FooterProps) {
  return (
    <footer className="bg-[#312A25] text-[#F8F5EF] py-12 border-t border-[#312A25]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#F8F5EF]/10">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl font-bold tracking-tight text-[#F8F5EF]">
              Maria Helena | Cabelo &amp; Maquiagem
            </h3>
            <p className="text-xs text-[#F8F5EF]/70 mt-1">
              Caçapava do Sul — RS
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-[#F8F5EF]/80">
            <a href="#hero" className="hover:text-[#B89A5E] transition-colors">
              Início
            </a>
            <a
              href={SITE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B89A5E] transition-colors"
            >
              Instagram
            </a>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B89A5E] transition-colors"
            >
              WhatsApp
            </a>
            <button
              onClick={onOpenPhotoManager}
              className="text-xs opacity-50 hover:opacity-100 transition-opacity underline"
              title="Fotos"
            >
              Gerenciar Fotos
            </button>
          </div>

        </div>

        {/* Rights */}
        <div className="pt-6 text-center text-xs text-[#F8F5EF]/50">
          <p>© {new Date().getFullYear()} Maria Helena | Cabelo &amp; Maquiagem. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
