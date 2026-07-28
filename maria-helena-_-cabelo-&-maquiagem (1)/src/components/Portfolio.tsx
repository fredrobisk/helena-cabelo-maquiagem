import { useState } from 'react';
import { PortfolioItem, PortfolioCategory } from '../types';
import { X, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface PortfolioProps {
  portfolioItems: PortfolioItem[];
}

export default function Portfolio({ portfolioItems }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { key: PortfolioCategory; label: string }[] = [
    { key: 'todos', label: 'Todos' },
    { key: 'maquiagem', label: 'Maquiagem' },
    { key: 'penteados', label: 'Penteados' },
    { key: 'cabelo', label: 'Cabelo' },
    { key: 'producoes', label: 'Produções completas' },
  ];

  const filteredItems = portfolioItems.filter((item) => {
    if (selectedCategory === 'todos') return true;
    return item.category === selectedCategory;
  });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89A5E] block mb-2">
            Galeria
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#312A25] tracking-tight">
            Portfólio
          </h2>
        </div>

        {/* Categories Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                selectedCategory === cat.key
                  ? 'bg-[#312A25] text-white shadow-xs'
                  : 'bg-[#F8F5EF] text-[#312A25]/80 hover:bg-[#E9E1D5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group cursor-pointer aspect-[3/4] rounded-xl overflow-hidden bg-[#E9E1D5] relative shadow-xs hover:shadow-md transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-xs font-medium text-white uppercase tracking-wider bg-[#312A25]/80 backdrop-blur-xs px-3 py-1 rounded-full">
                  {item.categoryLabel}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* See more on Instagram Link */}
        <div className="mt-16 text-center">
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#312A25] hover:text-[#B89A5E] border border-[#E9E1D5] hover:border-[#B89A5E] px-6 py-3 rounded-full transition-all duration-200"
          >
            <Instagram className="w-4 h-4 text-[#B89A5E]" />
            <span>Veja mais trabalhos no Instagram</span>
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            aria-label="Fechar galeria"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredItems[lightboxIndex].imageUrl}
              alt={filteredItems[lightboxIndex].altText}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
