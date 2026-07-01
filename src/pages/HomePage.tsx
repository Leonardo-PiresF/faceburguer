import Hero from '../components/Hero';
import Diferenciais from '../components/Diferenciais';
import MaisVendidos from '../components/MaisVendidos';
import MenuSection from '../components/menu/MenuSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <main className="pt-14"> {/* offset for fixed navbar */}
      <Hero />
      <Diferenciais />
      <MaisVendidos />
      <MenuSection />
      <Footer />
    </main>
  );
}
