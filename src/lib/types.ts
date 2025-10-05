export type ArtistPersona = {
  name: string;
  genre: string;
};

export type Song = {
  title: string;
  genre: string;
  producer: string;
  streams?: number;
};

export type ScheduledSong = {
  song: Song;
  releaseDay: number;
  preOrderLink: string;
}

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

export type ArtistStatus =
  | 'Unknown Artist'
  | 'Local Act'
  | 'Rising Star'
  | 'Established Act'
  | 'Mainstream Artist'
  | 'Global Superstar';
    
