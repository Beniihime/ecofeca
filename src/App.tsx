import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero, Steps, Formula, Materials, Specs, Audience } from './components/Sections';
import { Testing } from './components/Testing';
import { Footer } from './components/Footer';
import { TornEdge } from './components/TornEdge';
import { Marquee } from './components/Marquee';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <TornEdge fill="#f1e8d7" />
        <Steps />
        <TornEdge fill="#f1e8d7" flip />
        <Formula />
        <Materials />
        <TornEdge fill="#245c2f" />
        <Specs />
        <TornEdge fill="#245c2f" flip />
        <Audience />
        <TornEdge fill="#f1e8d7" />
        <Testing />
        <TornEdge fill="#f1e8d7" flip />
      </main>
      <Footer />
    </MotionConfig>
  );
}
