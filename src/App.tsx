import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Philosophy from './sections/Philosophy';
import Teaching from './sections/Teaching';
import Materials from './sections/Materials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Teaching />
        <Materials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
