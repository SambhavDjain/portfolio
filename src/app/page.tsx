import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      <Hero />
      <div className="relative">
        <Skills />
        <Projects />
        <About />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
