import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedVehicles } from "@/components/home/FeaturedVehicles";
import { GallerySection } from "@/components/home/GallerySection";
import { SocialHub } from "@/components/home/SocialHub";
import { VideoGallery } from "@/components/home/VideoGallery";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { HorizonDivider } from "@/components/ui/HorizonDivider";

// Always render fresh: the homepage shows admin-managed vehicles, reviews,
// and videos, all of which can change at any time from /admin.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <FeaturedVehicles />
        <HorizonDivider />
        <GallerySection />
        <SocialHub />
        <VideoGallery />
        <HorizonDivider />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
