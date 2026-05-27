import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Journey from '@/components/Journey';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        {/* Animated background orbs */}
        <div className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-[#00d4ff]/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute -bottom-40 -left-40 w-[700px] h-[700px] bg-[#a855f7]/10 rounded-full blur-[150px] animate-float-slow" />
      </div>

      {/* Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
      <Footer />
    </main>
  );
}
