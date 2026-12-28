import { useEffect } from 'react';
import LanguageProvider from './i18n/LanguageProvider';
import { useLang } from './i18n/context';
import CommandPalette from './components/layout/CommandPalette';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import Hero from './components/layout/Hero';
import Topbar from './components/layout/Topbar';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Toast from './components/ui/Toast';

const Page = () => {
  const { ui } = useLang();

  // Deep links (/#skills, /#projects/papers): the browser tries to jump before React renders, so retry once mounted.
  useEffect(() => {
    const id = window.location.hash.slice(1).split('/')[0];
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="relative min-h-screen">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:rounded-xl focus:bg-cta focus:text-cta-fg"
      >
        {ui.skipToContent}
      </a>
      <div aria-hidden className="page-light" />
      <ScrollProgress />
      <Topbar />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
        <main id="content" tabIndex={-1} className="outline-none">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <div className="py-10 sm:py-16">
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
      <Toast />
      <CommandPalette />
    </div>
  );
};

const App = () => (
  <LanguageProvider>
    <Page />
  </LanguageProvider>
);

export default App;
