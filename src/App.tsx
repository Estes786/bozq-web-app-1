import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    document.title = 'BOZQ Barbershop - Duduk Anteng, Pulang Ganteng | Cukur Rambut Profesional Banyumas';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Barbershop terbaik di Banyumas dengan layanan profesional. BOZQ - Duduk Anteng, Pulang Ganteng. Lokasi strategis di Kedungrandu, Patikraja.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Barbershop terbaik di Banyumas dengan layanan profesional. BOZQ - Duduk Anteng, Pulang Ganteng. Lokasi strategis di Kedungrandu, Patikraja.';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-neutral-900">
      <Hero />
      <Services />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
