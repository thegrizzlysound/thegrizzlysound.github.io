import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { VideoGallery } from "@/components/VideoGallery";
import { TourDates } from "@/components/TourDates";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <About />
        <VideoGallery />
        <TourDates />
      </main>
      <Footer />
    </div>
  );
}
