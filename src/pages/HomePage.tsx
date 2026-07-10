import { useEffect } from 'react';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import NewArrivals from '../components/home/NewArrivals';
import TrendingCarousel from '../components/home/TrendingCarousel';
import SpecialOffers from '../components/home/SpecialOffers';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import InstagramNewsletter from '../components/home/InstagramNewsletter';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Noor Jewelry — Pakistan\'s Premium Jewelry Brand';
  }, []);

  return (
    <main>
      <Hero />
      <Categories />
      <NewArrivals />
      <TrendingCarousel />
      <SpecialOffers />
      <WhyChooseUs />
      <Testimonials />
      <InstagramNewsletter />
    </main>
  );
}
