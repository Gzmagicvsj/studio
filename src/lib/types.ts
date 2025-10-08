

export type ArtistPersona = {
  name: string;
  genre: string;
  skills: {
    songwriting: number;
    vocals: number;
    stagePresence: number;
  }
};

export type Song = {
  id: number;
  title: string;
  genre: string;
  producer: string;
  duration: string;
  featuredArtist?: string;
  streams?: number;
  credits?: {
    writers: string;
    publisher: string;
  }
  hasVideo?: boolean;
  leaked?: boolean;
  lyrics?: string;
  coverArt?: string;
};

export type ReleaseProject = {
  id: number;
  title: string;
  type: 'Album' | 'EP' | 'Mixtape';
  songs: Song[];
  coverArt?: string;
}

export type Video = {
  id: number;
  title: string;
  channel: string;
  views: number;
  likes: number;
  thumbnail: string;
  comments: { user: string; text: string; }[];
  album?: string;
  licenses?: string;
  artistSong?: string; // Player song used in the video
  director?: string;
  budget?: number;
}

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

export type SyncRequest = {
  id: number;
  day: number;
  video: Pick<Video, 'id' | 'title' | 'channel' | 'thumbnail'>;
  playerSong: Pick<Song, 'title'>;
  status: 'pending' | 'approved' | 'takedown';
  potentialRoyalties: number;
}

export type SampleRequest = {
    id: number;
    day: number;
    artist: Omit<CollaborationArtist, 'id' | 'cost' | 'avatar'>;
    playerSong: Pick<Song, 'title'>;
    newSongTitle: string;
    status: 'pending' | 'cleared' | 'denied';
    offer: {
        upfront: number;
        royaltySplit: number;
    };
}

export type FeatureRequest = {
  id: number;
  artist: Omit<CollaborationArtist, 'id' | 'cost' | 'avatar'>;
  offer: number;
  message: string;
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

export type CollaborationArtist = {
  id: number;
  name: string;
  genre: string;
  status: ArtistStatus;
  avatar: string;
  cost: number;
  origin: string;
};

export type InterviewRequest = {
    id: number;
    day?: number; // Day it is booked for
    platform: string;
    status: 'new' | 'accepted' | 'declined' | 'booked' | 'completed';
    videoId?: number;
    message: string;
};

export type OnTheRadarRequest = {
    id: number;
    day?: number; // Day it is booked for
    platform: 'On The Radar';
    status: 'new' | 'accepted' | 'declined' | 'booked' | 'completed';
    videoId?: number;
    message: string;
};

import type { SocialPost } from "@/components/social-feed";
import type { Chirp } from "@/components/chirper-app";

export type RecentActivity = {
    type: 'release' | 'video' | 'feature' | 'leak' | 'marketing' | 'sample' | 'interview' | 'on-the-radar' | 'award_win' | 'diss_track';
    day: number;
    name: string; // For marketing, this is the song title. For others, it's the item name.
    campaignType?: string; // e.g., 'social', 'playlist'
    boostStrength?: number; // For marketing, the strength of the boost
}

export type RecordDeal = {
    id: string;
    name: string;
    type: 'Indie' | 'Major';
    description: string;
    advance: number;
    royaltySplit: number; // Percentage the label takes
    perks?: ('free_playlist_pitching' | 'guaranteed_alist_director')[];
}

export type MerchItem = {
    id: number;
    name: string;
    type: 'T-Shirt' | 'Hoodie' | 'Vinyl' | 'Cap';
    price: number;
    creationCost: number;
    image: string;
    sold: number;
    projectId?: number;
    collabBrand?: string;
};

export type Award = {
    id: number;
    category: string;
    nominee: string;
    isWinner: boolean;
};

export type RivalryEvent = {
    id: number;
    rivalName: string;
    description: string;
    status: 'active' | 'resolved';
};
    
export interface GameState {
    songs: Song[];
    unreleasedProjects: ReleaseProject[];
    releasedSongs: Song[];
    videos: Video[];
    interviews: InterviewRequest[];
    onTheRadarRequests: OnTheRadarRequest[];
    currentDay: number;
    events: GameEvent[];
    featureRequests: FeatureRequest[];
    syncRequests: SyncRequest[];
    sampleRequests: SampleRequest[];
    money: number;
    ownedProperties: Property[];
    followers: number;
    monthlyListeners: number;
    artistStatus: ArtistStatus;
    accumulatedRoyalties: number;
    scheduledProjects: (ReleaseProject & { releaseDay: number; preOrderLink: string })[];
    socialPosts: SocialPost[];
    chirps: Chirp[];
    buzz: number;
    recentActivity?: RecentActivity[];
    distributor?: string;
    distributorSubscriptionEndDay?: number;
    recordDeals: RecordDeal[];
    labelDeal: RecordDeal | null;
    awards: Award[];
    rivalries: RivalryEvent[];
    merch: MerchItem[];
}
