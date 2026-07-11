import { Loader } from '@/components/Loader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Menu } from '@/components/Menu';
import { Offers } from '@/components/Offers';
import { Gallery } from '@/components/Gallery';
import { Testimonials } from '@/components/Testimonials';
import { About } from '@/components/About';
import { Location } from '@/components/Location';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <WhyChooseUs />
        <Menu />
        <Offers />
        <Gallery />
        <Testimonials />
        <About />
        <Location />
      </main>
      <Footer />
    </>
  );
}
