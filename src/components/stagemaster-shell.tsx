

"use client";

import { useState, useEffect } from 'react';
import type { ArtistPersona, GameState } from '@/lib/types';
import ArtistPersonaForm from '@/components/artist-persona-form';
import ArtistDashboard from '@/components/artist-dashboard';
import { AnimatePresence, motion } from 'framer-motion';

const defaultGameState: GameState = {
  songs: [],
  unreleasedProjects: [],
  releasedSongs: [],
  videos: [],
  interviews: [],
  onTheRadarRequests: [],
  currentDay: 1,
  events: [],
  featureRequests: [],
  syncRequests: [],
  sampleRequests: [],
  money: 1000,
  ownedProperties: [],
  followers: 0,
  monthlyListeners: 0,
  artistStatus: 'Unknown Artist',
  accumulatedRoyalties: 0,
  scheduledProjects: [],
  socialPosts: [],
  chirps: [],
  buzz: 50,
  recentActivity: [],
};

export default function StageMasterShell() {
  const [artistPersona, setArtistPersona] = useState<ArtistPersona | null>(null);
  const [gameState, setGameState] = useState<GameState>(defaultGameState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedPersona = localStorage.getItem('stageMasterPersona');
    const savedGameState = localStorage.getItem('stageMasterGameState');

    if (savedPersona) {
      setArtistPersona(JSON.parse(savedPersona));
    }
    if (savedGameState) {
      // Make sure to merge with default state to include new properties
      const loadedState = JSON.parse(savedGameState);
      setGameState(prevState => ({...defaultGameState, ...prevState, ...loadedState}));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded && artistPersona) {
      localStorage.setItem('stageMasterPersona', JSON.stringify(artistPersona));
    }
  }, [artistPersona, isLoaded]);

  useEffect(() => {
    if (isLoaded && artistPersona) {
      localStorage.setItem('stageMasterGameState', JSON.stringify(gameState));
    }
  }, [gameState, artistPersona, isLoaded]);

  const handlePersonaCreated = (persona: ArtistPersona) => {
    setArtistPersona(persona);
    setGameState(defaultGameState); // Reset game state for new artist
  };

  const handleStateChange = (newState: GameState) => {
    setGameState(newState);
  };
  
  if (!isLoaded) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div>
        </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!artistPersona ? (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center min-h-screen"
        >
          <ArtistPersonaForm onPersonaCreated={handlePersonaCreated} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ArtistDashboard 
            persona={artistPersona} 
            initialState={gameState}
            onStateChange={handleStateChange} 
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
