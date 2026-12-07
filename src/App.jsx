import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import EnvelopeIntro from './components/EnvelopeIntro';
import InvitationCard from './components/InvitationCard';
import MusicToggle from './components/MusicToggle';
import { FloatingPetals } from './components/decorations/WatercolorArtwork';
import { invitationData } from './data/invitationData';

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  // Envelope animation stages:
  // 'closed' -> 'unsealing' -> 'flap-open' -> 'card-emerging' -> 'revealing' -> 'open'
  const [stage, setStage] = useState('closed');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    const audio = new Audio(invitationData.music.src);
    audio.loop = true;
    audio.volume = 0.36;
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleEnded = () => setIsMusicPlaying(false);
    audio.addEventListener('ended', handleEnded);

    return () => {
      timersRef.current.forEach(clearTimeout);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsMusicPlaying(true);
    } catch {
      // Mobile browser blocked or audio unavailable; user can still use MusicToggle
      setIsMusicPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      await startMusic();
    }
  };

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;

    // Start soft instrumental piano on user interaction
    startMusic();

    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    if (prefersReducedMotion) {
      setStage('revealing');
      timersRef.current.push(setTimeout(() => setStage('open'), 350));
      return;
    }

    // Step 1: Envelope scales up, wax seal breaks/fades with golden sparkles
    setStage('unsealing');

    // Step 2: Triangular flap rotates upward in 3D
    timersRef.current.push(setTimeout(() => setStage('flap-open'), 580));

    // Step 3: Ivory invitation card emerges upward from the envelope
    timersRef.current.push(setTimeout(() => setStage('card-emerging'), 1420));

    // Step 4: Card expands smoothly & envelope fades away
    timersRef.current.push(setTimeout(() => setStage('revealing'), 2460));

    // Full invitation interactive view
    timersRef.current.push(setTimeout(() => setStage('open'), 3120));
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden watercolor-canvas">
      <div className="paper-grain fixed inset-0 pointer-events-none z-0" />
      <FloatingPetals />

      <AnimatePresence mode="wait">
        {stage !== 'open' ? (
          <EnvelopeIntro
            key="envelope-intro"
            stage={stage}
            babyName={invitationData.babyFullName}
            envelopePrompt={invitationData.envelopePrompt}
            onOpenStart={handleOpenEnvelope}
          />
        ) : (
          <InvitationCard key="invitation-card" data={invitationData} />
        )}
      </AnimatePresence>

      {stage !== 'closed' && (
        <MusicToggle isPlaying={isMusicPlaying} onToggle={toggleMusic} />
      )}
    </div>
  );
}
