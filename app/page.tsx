import { getGalleryImages, getGalleryCategories } from "@/lib/gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  const images = getGalleryImages();
  const categories = getGalleryCategories();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Gallery images={images} categories={categories} />
        <About />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
