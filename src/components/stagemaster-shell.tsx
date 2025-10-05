"use client";

import { useState } from 'react';
import type { ArtistPersona } from '@/lib/types';
import ArtistPersonaForm from '@/components/artist-persona-form';
import ArtistDashboard from '@/components/artist-dashboard';
import { AnimatePresence, motion } from 'framer-motion';

export default function StageMasterShell() {
  const [artistPersona, setArtistPersona] = useState<ArtistPersona | null>(null);

  const handlePersonaCreated = (persona: ArtistPersona) => {
    setArtistPersona(persona);
  };

  return (
    <AnimatePresence mode="wait">
      {!artistPersona ? (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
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
          <ArtistDashboard persona={artistPersona} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
