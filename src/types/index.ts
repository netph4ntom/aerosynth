export type FocusIconKey = 'cpu' | 'globe' | 'software' | 'bot';

export type ActivityIconKey = 'flask' | 'calendar' | 'users';

export interface HeroContent {
  title: string;
  subtitle: string;
  tagline: string;
}

export interface HistoryContent {
  title: string;
  description: string;
}

export interface FocusItem {
  id: string;
  label: string;
  icon: FocusIconKey;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  icon: ActivityIconKey;
}

export interface MemberPhoto {
  url: string;
  storagePath?: string;
}

export interface MemberSocials {
  instagram?: string;
  linkedin?: string;
  github?: string;
}

export interface Member {
  id: string;
  name: string;
  photo?: string;
  storagePath?: string;
  photos?: MemberPhoto[];
  bio?: string;
  socials?: MemberSocials;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  date: string;
  storagePath?: string;
}
