import Hero from './components/Hero';
import Journey from './components/Journey';
import Poem from './components/Poem';
import Timeline from './components/Timeline';
import Tribute from './components/Tribute';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Hero />
      <Journey />
      <Poem />
      <Timeline />
      <Tribute />
      <Footer />
    </div>
  );
}

export default App;
