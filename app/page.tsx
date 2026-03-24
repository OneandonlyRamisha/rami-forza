import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FeaturedEvent from "@/components/home/FeaturedEvent";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import AboutVignette from "@/components/home/AboutVignette";
import ArtistSpotlight from "@/components/home/ArtistSpotlight";
import EventCategories from "@/components/home/EventCategories";
import NewsTeaser from "@/components/home/NewsTeaser";
import Newsletter from "@/components/home/Newsletter";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedEvent />
        <UpcomingEvents />
        <AboutVignette />
        <ArtistSpotlight />
        <EventCategories />
        <NewsTeaser />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
