export interface MediaContent {
  text?: string;
  images?: string[];
  audioUrl?: string;
  videoUrl?: string;
}

export interface ParcoursLocation {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  radius: number;
  content: MediaContent;
  order: number;
}

export type RouteType = 'ordered' | 'shortest';

export interface Parcours {
  id: string;
  name: string;
  description: string;
  coverImage?: string;
  locations: ParcoursLocation[];
  routeType: RouteType;
  createdAt: string;
  updatedAt: string;
}

export type ExperiencePhase = 'intro' | 'loading' | 'experience' | 'content' | 'navigation' | 'completed';
