export interface GeneratedContent {
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  benefits: {
    title: string;
    items: Array<{
      title: string;
      description: string;
      icon: string;
    }>;
  };
  services: {
    title: string;
    items: Array<{
      name: string;
      description: string;
    }>;
  };
  about: {
    title: string;
    description: string;
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
  testimonials: Array<{
    name: string;
    role: string;
    text: string;
  }>;
}

export interface GeneratedSEO {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
}

export interface GeneratedMetadata {
  title: string;
  description: string;
  ogImage?: string;
}

export interface SiteColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface SocialMedia {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  tiktok?: string;
}

export type VisualStyle =
  | "moderno"
  | "minimalista"
  | "corporativo"
  | "premium"
  | "tecnologico";

export interface ProjectData {
  businessName: string;
  industry: string;
  description: string;
  services: string[];
  style: VisualStyle;
  colors: SiteColors;
  contact: ContactInfo;
  socialMedia?: SocialMedia;
}
