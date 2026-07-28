export type PortfolioCategory = 'todos' | 'maquiagem' | 'penteados' | 'cabelo' | 'producoes';

export interface ServiceGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
  imageUrl: string;
  altText: string;
}

export interface PortfolioItem {
  id: string;
  category: 'maquiagem' | 'penteados' | 'cabelo' | 'producoes';
  categoryLabel: string;
  imageUrl: string;
  altText: string;
}

export interface ExperienceFeature {
  id: string;
  title: string;
  description: string;
}

