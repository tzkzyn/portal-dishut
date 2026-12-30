import { FloatingChatButton } from "@/components/FloatingChatButton";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { NewsSection } from "@/components/NewsSection";
import { ProductCatalogSection } from "@/components/ProductCatalogSection";
import { ProfileSection } from "@/components/ProfileSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProfileSection />
        <NewsSection />
        <ProductCatalogSection />
        <GallerySection />
      </main>
      <Footer />
      <FloatingChatButton />
    </div>
  );
}
