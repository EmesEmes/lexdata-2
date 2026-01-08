export type Language = 'es' | 'en';

export interface LocalizedString {
  es: string;
  en: string;
}

export interface ServiceDetail {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  requirements: LocalizedString[];
  procedure: LocalizedString[];
}

export interface ServiceCategory {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  image: string;
  services: ServiceDetail[];
}

export interface SiteContent {
  nav: {
    home: LocalizedString;
    services: LocalizedString;
    about: LocalizedString;
    contact: LocalizedString;
  };
  hero: {
    title: LocalizedString;
    subtitle: LocalizedString;
    cta: LocalizedString;
  };
  about: {
    title: LocalizedString;
    mainText: LocalizedString;
    missionTitle: LocalizedString;
    missionText: LocalizedString;
    visionTitle: LocalizedString;
    visionText: LocalizedString;
  };
  cta: {
    title: LocalizedString;
    text: LocalizedString;
    button: LocalizedString;
  };
}