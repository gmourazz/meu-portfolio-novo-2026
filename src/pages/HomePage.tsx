import { useCallback, useRef, useState } from 'react';
import { GameHud } from '../components/portfolio/GameHud';
import { PillNav } from '../components/portfolio/PillNav';
import { HeroArcade } from '../components/portfolio/HeroArcade';
import { AboutBento, Marquee } from '../components/portfolio/AboutBento';
import { Manifesto, StoryMode, MobileShowcase } from '../components/portfolio/StorySections';
import { ProjectsTrack } from '../components/portfolio/ProjectsTrack';
import { Process, Evolution } from '../components/portfolio/ProcessAndEvolution';
import { StackAndCerts } from '../components/portfolio/StackAndCerts';
import { Reviews, ContactFinale } from '../components/portfolio/ReviewsAndContact';
import { usePortfolioMotion } from '../hooks/usePortfolioMotion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { achievements } from '../data/portfolio';

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState('inicio');
  const unlockedRef = useRef(new Set<string>());
  const [unlocked, setUnlocked] = useState(0);
  const [toast, setToast] = useState<{ title: string; xp: string; key: number } | null>(null);

  const onSection = useCallback((id: string) => {
    setActive(id);
    const ach = achievements[id];
    if (!ach || unlockedRef.current.has(id)) return;
    unlockedRef.current.add(id);
    setUnlocked(unlockedRef.current.size);
    setToast({ title: ach[0], xp: ach[1], key: Date.now() });
  }, []);

  usePortfolioMotion(rootRef, !reduced, onSection);

  return (
    <div ref={rootRef} className="pf">
      <GameHud unlocked={unlocked} toast={toast} />
      <PillNav active={active} />
      <HeroArcade />
      <Marquee />
      <AboutBento />
      <Manifesto />
      <StoryMode />
      <MobileShowcase />
      <ProjectsTrack />
      <Process />
      <Evolution />
      <StackAndCerts />
      <Reviews />
      <ContactFinale />
    </div>
  );
}
