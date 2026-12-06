import { MotionConfig } from 'framer-motion';
import { ChapterRail } from './components/effects/ChapterRail';
import { CursorLabel } from './components/effects/CursorLabel';
import { FilmGrain } from './components/effects/FilmGrain';
import { ScrollProgressBar } from './components/effects/ScrollProgressBar';
import { Footer } from './components/layout/Footer';
import { TopBar } from './components/layout/TopBar';
import { RoadmapSection } from './components/roadmap/RoadmapSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { StackSection } from './components/sections/StackSection';
import { WorkSection } from './components/sections/WorkSection';
import { useChapterTheme } from './hooks/useChapterTheme';
import { ScrollContext, useLenisSetup } from './hooks/useLenis';

export function App() {
  const scrollControls = useLenisSetup();
  const activeChapter = useChapterTheme();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollContext.Provider value={scrollControls}>
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to content
        </a>
        <FilmGrain />
        <ScrollProgressBar />
        <TopBar />
        <ChapterRail activeChapter={activeChapter} />
        <CursorLabel />
        <main id="main-content">
          <HeroSection />
          <WorkSection />
          <RoadmapSection />
          <StackSection />
          <ContactSection />
        </main>
        <Footer />
      </ScrollContext.Provider>
    </MotionConfig>
  );
}
