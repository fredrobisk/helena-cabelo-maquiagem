import { ServiceGroup, PortfolioItem, ExperienceFeature } from '../types';
import heroImg from '../assets/images/maria_helena_hero_1785139867048.jpg';
import aboutImg from '../assets/images/regenerated_image_1785140680684.jpg';
import portfolio1Img from '../assets/images/regenerated_image_1785141508495.jpg';

export const SITE_INFO = {
  name: "Maria Helena",
  title: "Cabelo & Maquiagem",
  experienceYears: 18,
  city: "Caçapava do Sul",
  state: "RS",
  locationName: "D'Beauty Estúdio",
  locationSummary: "D'Beauty Estúdio • Caçapava do Sul — RS",
  phoneRaw: "555599623650",
  whatsappUrl: "https://wa.me/555599623650?text=Ol%C3%A1%2C%20Maria%20Helena%21%20Vi%20seu%20site%20e%20gostaria%20de%20consultar%20um%20hor%C3%A1rio.",
  instagramHandle: "@helena_cabeloemake",
  instagramUrl: "https://www.instagram.com/helena_cabeloemake/",
};

// High-resolution real photography
export const HERO_IMAGE = heroImg;
export const ABOUT_IMAGE = aboutImg;

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "cabelo",
    title: "Cabelo",
    description: "Serviços pensados para respeitar o estilo, a rotina e as necessidades de cada cliente.",
    items: ["Cortes", "Coloração", "Escova", "Progressiva", "Mechas"],
    imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    altText: "Serviços de cabelo com Maria Helena"
  },
  {
    id: "maquiagem",
    title: "Maquiagem",
    description: "Maquiagens personalizadas, desde produções leves e naturais até propostas mais marcantes.",
    items: ["Maquiagem social", "Maquiagem para noivas", "Produções para festas e eventos"],
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    altText: "Maquiagem personalizada para clientes"
  },
  {
    id: "penteados-ocasioes",
    title: "Penteados e ocasiões especiais",
    description: "Produções completas para tornar cada ocasião ainda mais especial.",
    items: ["Penteados", "Produção para noivas", "Madrinhas", "Formandas", "Debutantes", "Ensaios", "Festas e eventos"],
    imageUrl: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    altText: "Penteados e produções para ocasiões especiais"
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "p1",
    category: "maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: portfolio1Img,
    altText: "Maquiagem social com tons neutros"
  },
  {
    id: "p2",
    category: "producoes",
    categoryLabel: "Produções completas",
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80",
    altText: "Produção de noiva elegante"
  },
  {
    id: "p3",
    category: "penteados",
    categoryLabel: "Penteados",
    imageUrl: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=80",
    altText: "Penteado coque estilizado"
  },
  {
    id: "p4",
    category: "cabelo",
    categoryLabel: "Cabelo",
    imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=80",
    altText: "Cabelo finalizado com ondas e brilho natural"
  },
  {
    id: "p5",
    category: "penteados",
    categoryLabel: "Penteados",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
    altText: "Penteado delicado para eventos"
  },
  {
    id: "p6",
    category: "maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80",
    altText: "Maquiagem social marcante"
  },
  {
    id: "p7",
    category: "cabelo",
    categoryLabel: "Cabelo",
    imageUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1000&q=80",
    altText: "Corte e escova modelada"
  },
  {
    id: "p8",
    category: "producoes",
    categoryLabel: "Produções completas",
    imageUrl: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80",
    altText: "Atendimento de beleza no D'Beauty Estúdio"
  }
];

export const EXPERIENCE_FEATURES: ExperienceFeature[] = [
  {
    id: "f1",
    title: "Carisma e acolhimento",
    description: "Atendimento caloroso e humano para que você se sinta à vontade desde o primeiro contato."
  },
  {
    id: "f2",
    title: "Pontualidade",
    description: "Compromisso com o seu tempo e organização em cada agendamento."
  },
  {
    id: "f3",
    title: "Orientação sincera",
    description: "Conselhos honestos para valorizar a sua beleza respeitando o seu gosto e personalidade."
  },
  {
    id: "f4",
    title: "Cuidado com cada detalhe",
    description: "Capricho e dedicação em todas as etapas, da preparação ao toque final."
  }
];
