import { useTranslation } from 'react-i18next';
import Header from './app/components/header';
import Hero from './app/components/hero';
import Projects from './app/components/projects';
import Experience from './app/components/experience';
import Services from './app/components/services';
import About from './app/components/about';
import Skills from './app/components/skills';
import Contact from './app/components/contact';
import Footer from './app/components/footer';

function App() {
  const { t } = useTranslation();

  return (
    <>
      <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60">
        {t('skip')}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Projects />
        <Experience />
        <Services />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
