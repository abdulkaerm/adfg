import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import Stats from '@/sections/Stats';
import About from '@/sections/About';
import Services from '@/sections/Services';
import Fleet from '@/sections/Fleet';
import Projects from '@/sections/Projects';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Contact from '@/sections/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Fleet />
        <Projects />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
