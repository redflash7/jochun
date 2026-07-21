export type SpotCategory = 'nature' | 'food' | 'cafe' | 'activity' | 'culture';

export interface Spot {
  id: string;
  name: string;
  category: SpotCategory;
  time: string;
  description: string;
  duration: string;
  coords: {
    x: number;
    y: number;
  };
  completed?: boolean;
  customNote?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  theme: string;
  spots: Spot[];
}

export type TravelTheme = 'healing' | 'foodie' | 'family' | 'photo';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
