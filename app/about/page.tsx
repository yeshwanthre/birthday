
'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import AboutHero from './AboutHero';
import MissionSection from './MissionSection';
import TeamSection from './TeamSection';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <AboutHero />
        <MissionSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
