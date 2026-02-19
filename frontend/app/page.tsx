import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Collaborators from '@/components/Collaborators';
import Music from '@/components/Music';
import Merch from '@/components/Merch';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white scroll-smooth">
      <Navbar />
      <Hero />
      <Collaborators />
      <Music />
      <Merch />
      <Footer />
    </main>
  );
}
