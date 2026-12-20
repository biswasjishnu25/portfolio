import { useState, type ReactElement } from 'react';
import { originals, profiles, type Original, type SectionId } from './data/portfolio';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Reel from './components/Reel';
import NowStreaming from './components/NowStreaming';
import Seasons from './components/Seasons';
import Originals from './components/Originals';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';
import AboutModal from './components/AboutModal';

type Stage = 'intro' | 'home';

export default function App() {
  const [stage, setStage] = useState<Stage>('intro');
  const [reel, setReel] = useState(false);
  const [about, setAbout] = useState(false);
  const [project, setProject] = useState<Original | null>(null);

  // One fixed layout (the recruiter order: roles and results first).
  const profile = profiles[0];

  if (stage === 'intro')
    return (
      <Intro
        onDone={() => {
          setStage('home');
          window.scrollTo(0, 0);
        }}
      />
    );

  const sections: Record<SectionId, ReactElement> = {
    now: <NowStreaming key="now" />,
    seasons: <Seasons key="seasons" />,
    originals: <Originals key="originals" first={profile.rowFirst} onOpen={setProject} />,
    skills: <Skills key="skills" />,
  };
  const featured = originals.find((o) => o.id === profile.featured) ?? originals[0];

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero featured={featured} onPlay={() => setReel(true)} onMore={() => setAbout(true)} onFeatured={() => setProject(featured)} />
        {profile.order.map((id) => sections[id])}
        <Contact />
      </main>
      <footer className="foot">
        <p>
          Jishnu: The Series is a personal portfolio styled as a streaming catalogue. It is not affiliated with any streaming
          service.
        </p>
        <p>© {new Date().getFullYear()} Jishnu Biswas</p>
      </footer>
      {reel && <Reel onClose={() => setReel(false)} />}
      {about && <AboutModal onClose={() => setAbout(false)} onPlay={() => { setAbout(false); setReel(true); }} />}
      {project && <ProjectModal item={project} onClose={() => setProject(null)} onOpen={setProject} />}
    </>
  );
}
