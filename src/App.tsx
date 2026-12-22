import { useEffect, useState, type ReactElement } from 'react';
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

const CONTACT_HASH = '#/contact';
const onContactPage = () => window.location.hash === CONTACT_HASH;

export default function App() {
  const [stage, setStage] = useState<Stage>(() => (onContactPage() ? 'home' : 'intro'));
  const [contact, setContact] = useState(onContactPage);
  const [reel, setReel] = useState(false);
  const [about, setAbout] = useState(false);
  const [project, setProject] = useState<Original | null>(null);

  // Contact is its own page, reached at #/contact (works on GitHub Pages and Vercel without a server).
  useEffect(() => {
    const sync = () => {
      const c = onContactPage();
      setContact(c);
      setProject(null);
      setAbout(false);
      setReel(false);
      const id = window.location.hash.slice(1);
      if (c || !id) window.scrollTo(0, 0);
      else requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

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

  const footer = (
    <footer className="foot">
      <p>
        Jishnu: The Series is a personal portfolio styled as a streaming catalogue. It is not affiliated with any streaming
        service.
      </p>
      <p>© {new Date().getFullYear()} Jishnu Biswas</p>
    </footer>
  );

  if (contact)
    return (
      <>
        <div className="grain" aria-hidden="true" />
        <Navbar contact />
        <main className="contact-page">
          <a className="back" href="#top">
            ← Back to home
          </a>
          <Contact />
        </main>
        {footer}
      </>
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
      </main>
      {footer}
      {reel && <Reel onClose={() => setReel(false)} />}
      {about && <AboutModal onClose={() => setAbout(false)} onPlay={() => { setAbout(false); setReel(true); }} />}
      {project && <ProjectModal item={project} onClose={() => setProject(null)} onOpen={setProject} />}
    </>
  );
}
