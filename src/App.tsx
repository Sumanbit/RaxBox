import HeroSection from './components/HeroSection';
import SocialLinks from './components/SocialLinks';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-red-50">
      <HeroSection />
      <SocialLinks />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
