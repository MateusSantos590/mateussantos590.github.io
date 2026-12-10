import { lazy, Suspense, useRef } from 'react';
import Topbar from './components/Topbar';
import Navigation from './components/Navigation';
import Toast from './components/Toast';
import CurvedLoop from './components/reactbits/CurvedLoop';
import Hero from './sections/Hero';
import useMediaQuery from './hooks/useMediaQuery';
import { PILLARS } from './data/content';
import { CROSSHAIR, POINTER_FINE } from './data/crosshair';

const Crosshair = lazy(() => import('./components/reactbits/Crosshair'));
// Seções abaixo da dobra: sob demanda no cliente, diretas no prerender (ver vite.config.js).
import { About, Contact, Footer, Projects, Stack } from './sections/registry';

// Altura reservada enquanto o trecho carrega, para o layout não pular (CLS).
const Reserve = ({ h }) => <div className="section-fallback" style={{ '--reserve': h }} aria-hidden="true" />;

// Estes componentes leem media queries, cujo valor no servidor (false) difere do valor no cliente.
// Por isso o estado fica aqui e não no App: se o App re-renderizasse no primeiro render do cliente,
// o React descartaria o HTML pré-renderizado das seções lazy que ainda não hidrataram, e todo o
// conteúdo abaixo da dobra sumiria por cerca de meio segundo, até os chunks chegarem.
function HeroCrosshair({ containerRef }) {
  const precise = useMediaQuery(POINTER_FINE);
  if (!precise) return null;
  return (
    <Suspense fallback={null}>
      <Crosshair containerRef={containerRef} {...CROSSHAIR} />
    </Suspense>
  );
}

function PillarsLoop() {
  const narrow = useMediaQuery('(max-width: 640px)');
  return (
    <CurvedLoop
      marqueeText={PILLARS}
      separator="✦"
      separatorColor="#f5a524"
      className="loop-text"
      speed={1}
      curveAmount={narrow ? 70 : 110}
      fontSize={narrow ? 92 : 52}
      fontWeight={400}
      edgeFade={0.35}
      scrollBoost={0.25}
      interactive
    />
  );
}

export default function App() {
  const heroRef = useRef(null);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Topbar />
      <main id="conteudo">
        <Hero sectionRef={heroRef}>
          <HeroCrosshair containerRef={heroRef} />
        </Hero>

        <div className="loop-band">
          <PillarsLoop />
        </div>

        <section id="projetos" className="section projects" tabIndex={-1} aria-labelledby="projetos-title">
          <Suspense fallback={<Reserve h="2400px" />}>
            <Projects />
          </Suspense>
        </section>

        <section id="sobre" className="section" tabIndex={-1} aria-labelledby="sobre-title">
          <Suspense fallback={<Reserve h="1100px" />}>
            <About />
          </Suspense>
        </section>

        <section id="stack" className="section" tabIndex={-1} aria-labelledby="stack-title">
          <Suspense fallback={<Reserve h="1300px" />}>
            <Stack />
          </Suspense>
        </section>

        <section id="contato" className="section contact" tabIndex={-1} aria-labelledby="contato-title">
          <Suspense fallback={<Reserve h="800px" />}>
            <Contact />
          </Suspense>
        </section>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <Navigation />
      <Toast />
    </>
  );
}
