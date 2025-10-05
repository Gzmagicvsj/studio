export type ArtistPersona = {
  name: string;
  genre: string;
  popularity: string;
};

export type Song = {
  title: string;
  genre: string;
  producer: string;
  streams?: number;
};

export type GameEvent = {
  id: number;
  day: number;
  description: string;
  status: 'new' | 'accepted' | 'declined';
};

export type Property = {
  id: string;
  name: string;
  type: 'Studio' | 'Apartment' | 'Loft' | 'Penthouse' | 'Mansion';
  price: number;
  description: string;
};

    