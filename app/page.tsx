import { Categories } from "./components/Categories";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InstagramSection } from "./components/InstagramSection";
import { ProductShowcase } from "./components/ProductShowcase";
import { WhyPetecaBuy } from "./components/WhyPetecaBuy";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Categories />
      <div className="institutional-grid page-shell">
        <WhyPetecaBuy />
        <ProductShowcase />
        <InstagramSection />
      </div>
      <CTASection />
      <Footer />
    </main>
  );
}
