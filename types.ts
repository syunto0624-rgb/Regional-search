export interface Place {
  name: string;
  description: string;
  feature: string;
  // Fix: Add latitude and longitude to support map functionality.
  latitude: number;
  longitude: number;
}

export type Language = 'ja' | 'en' | 'zh' | 'ko';
