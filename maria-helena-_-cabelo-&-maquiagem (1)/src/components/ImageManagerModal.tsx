import { useState } from 'react';
import { X, RotateCcw, Check, Sparkles } from 'lucide-react';
import { HERO_IMAGE, ABOUT_IMAGE, PORTFOLIO_DATA } from '../data/siteData';
import { PortfolioItem } from '../types';

interface ImageManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  heroImage: string;
  setHeroImage: (url: string) => void;
  aboutImage: string;
  setAboutImage: (url: string) => void;
  portfolioItems: PortfolioItem[];
  setPortfolioItems: (items: PortfolioItem[]) => void;
}

export default function ImageManagerModal({
  isOpen,
  onClose,
  heroImage,
  setHeroImage,
  aboutImage,
  setAboutImage,
  portfolioItems,
  setPortfolioItems,
}: ImageManagerModalProps) {
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'portfolio'>('hero');
  const [tempHero, setTempHero] = useState(heroImage);
  const [tempAbout, setTempAbout] = useState(aboutImage);
  const [editingPortfolioId, setEditingPortfolioId] = useState<string | null>(null);
  const [tempPortfolioUrl, setTempPortfolioUrl] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleReset = () => {
    setHeroImage(HERO_IMAGE);
    setAboutImage(ABOUT_IMAGE);
    setPortfolioItems(PORTFOLIO_DATA);
    setTempHero(HERO_IMAGE);
    setTempAbout(ABOUT_IMAGE);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveHero = () => {
    setHeroImage(tempHero);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveAbout = () => {
    setAboutImage(tempAbout);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSavePortfolioItem = (id: string) => {
    if (!tempPortfolioUrl) return;
    const updated = portfolioItems.map((item) =>
      item.id === id ? { ...item, imageUrl: tempPortfolioUrl } : item
    );
    setPortfolioItems(updated);
    setEditingPortfolioId(null);
    setTempPortfolioUrl('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-[#F8F5EF] max-w-2xl w-full rounded-2xl border border-[#E9E1D5] p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#312A25]/60 hover:text-[#312A25] hover:bg-[#E9E1D5]/40"
          aria-label="Fechar gerenciador"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-[#B89A5E]" />
          <h3 className="font-serif text-2xl font-bold text-[#312A25]">
            Personalizar Imagens do Site
          </h3>
        </div>
        <p className="text-xs text-[#312A25]/70 mb-6">
          Insira URLs das suas fotos reais de trabalho para atualizar as seções do site instantaneamente.
        </p>

        {savedSuccess && (
          <div className="mb-4 p-3 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2">
            <Check className="w-4 h-4 text-green-600" />
            <span>Imagens atualizadas com sucesso!</span>
          </div>
        )}

        {/* Modal Nav Tabs */}
        <div className="flex border-b border-[#E9E1D5] mb-6">
          <button
            onClick={() => setActiveTab('hero')}
            className={`pb-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'hero'
                ? 'text-[#B89A5E] border-b-2 border-[#B89A5E]'
                : 'text-[#312A25]/60 hover:text-[#312A25]'
            }`}
          >
            Foto Principal (Hero)
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`pb-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'about'
                ? 'text-[#B89A5E] border-b-2 border-[#B89A5E]'
                : 'text-[#312A25]/60 hover:text-[#312A25]'
            }`}
          >
            Foto Seção Sobre
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`pb-3 px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'portfolio'
                ? 'text-[#B89A5E] border-b-2 border-[#B89A5E]'
                : 'text-[#312A25]/60 hover:text-[#312A25]'
            }`}
          >
            Fotos do Portfólio ({portfolioItems.length})
          </button>
        </div>

        {/* Tab 1: Hero */}
        {activeTab === 'hero' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={tempHero}
                alt="Preview Hero"
                referrerPolicy="no-referrer"
                className="w-20 h-24 object-cover rounded-xl border border-[#E9E1D5] shadow-xs"
              />
              <div className="flex-1">
                <label className="block text-xs font-semibold uppercase text-[#312A25] mb-1">
                  URL da Foto do Hero
                </label>
                <input
                  type="text"
                  value={tempHero}
                  onChange={(e) => setTempHero(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E9E1D5] text-xs focus:outline-hidden focus:ring-1 focus:ring-[#B89A5E]"
                  placeholder="https://sua-foto-real.jpg"
                />
              </div>
            </div>
            <button
              onClick={handleSaveHero}
              className="bg-[#B89A5E] hover:bg-[#a3864f] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Aplicar Foto Principal
            </button>
          </div>
        )}

        {/* Tab 2: About */}
        {activeTab === 'about' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={tempAbout}
                alt="Preview About"
                referrerPolicy="no-referrer"
                className="w-20 h-24 object-cover rounded-xl border border-[#E9E1D5] shadow-xs"
              />
              <div className="flex-1">
                <label className="block text-xs font-semibold uppercase text-[#312A25] mb-1">
                  URL da Foto da Seção Sobre
                </label>
                <input
                  type="text"
                  value={tempAbout}
                  onChange={(e) => setTempAbout(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E9E1D5] text-xs focus:outline-hidden focus:ring-1 focus:ring-[#B89A5E]"
                  placeholder="https://sua-foto-trabalhando.jpg"
                />
              </div>
            </div>
            <button
              onClick={handleSaveAbout}
              className="bg-[#B89A5E] hover:bg-[#a3864f] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Aplicar Foto Sobre
            </button>
          </div>
        )}

        {/* Tab 3: Portfolio */}
        {activeTab === 'portfolio' && (
          <div className="space-y-3">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-white border border-[#E9E1D5] flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div>
                    <p className="font-bold text-[#312A25]">{item.categoryLabel}</p>
                    <p className="text-[#B89A5E] text-[10px] uppercase font-semibold">{item.category}</p>
                  </div>
                </div>

                {editingPortfolioId === item.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="URL da nova foto"
                      value={tempPortfolioUrl}
                      onChange={(e) => setTempPortfolioUrl(e.target.value)}
                      className="px-2 py-1 border rounded-xs text-xs w-48"
                    />
                    <button
                      onClick={() => handleSavePortfolioItem(item.id)}
                      className="bg-[#B89A5E] text-white px-3 py-1 rounded-xs font-semibold text-xs"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setEditingPortfolioId(item.id);
                      setTempPortfolioUrl(item.imageUrl);
                    }}
                    className="text-[#B89A5E] hover:underline font-semibold"
                  >
                    Alterar Foto
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Footer Reset Button */}
        <div className="mt-8 pt-4 border-t border-[#E9E1D5] flex items-center justify-between">
          <button
            onClick={handleReset}
            className="text-xs text-[#312A25]/60 hover:text-red-600 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar Fotos Padrão</span>
          </button>

          <button
            onClick={onClose}
            className="bg-[#312A25] text-white text-xs font-semibold px-5 py-2 rounded-full"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}
