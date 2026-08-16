import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryShowcase from '@/components/CategoryShowcase';
import ProductGrid from '@/components/ProductGrid';
import Payment from '@/components/Payment';
import LuminaCircle from '@/components/LuminaCircle';
import ArtisanSpotlight from '@/components/ArtisanSpotlight';
import ValueProps from '@/components/ValueProps';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <Hero />
        <CategoryShowcase />
        <ProductGrid />
        <Payment />
        <LuminaCircle />
        <ArtisanSpotlight />
        <ValueProps />
      </main>
      <Footer />
    </>
  );
}
