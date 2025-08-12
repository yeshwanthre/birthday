
'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ContactHero from './ContactHero';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ContactHero />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <ContactForm />
          <ContactInfo />
        </div>
      </main>
      <Footer />
    </div>
  );
}
