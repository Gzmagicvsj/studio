export type ArtistPersona = {
  name: string;
  genre: string;
  popularity: string;
};

export type Song = {
  title: string;
  genre: string;
  producer: string;
};

export type GameEvent = {
  id: number;
  day: number;
  description: string;
  status: 'new' | 'accepted' | 'declined';
};
