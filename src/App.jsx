import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import FeaturesSection from "./components/FeaturesSection";
import AboutSection from "./components/AboutSection";
import CTASection from "./components/CTASection";
import LatestSection from "./components/LatestSection";
import SupportersSection from "./components/SupportersSection";
import Footer from "./components/Footer";
import { products } from "./data/products";

function App() {
  const [loading, setLoading] = useState(true);
  const [latestItems, setLatestItems] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLatestItems(products);
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(
      ".section, .feature-card, .latest-card, .supporter-item, .stat-card, .footer-grid > div, .img-card"
    );

    targets.forEach((el, index) => {
      el.classList.add("reveal-on-scroll");
      el.style.setProperty("--reveal-delay", `${(index % 6) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      targets.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [loading]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <FeaturesSection />
        <AboutSection />
        <CTASection />
        <LatestSection
          products={latestItems}
          loading={loading}
          query={query}
          selectedCategory={selectedCategory}
          onQueryChange={setQuery}
          onCategoryChange={setSelectedCategory}
        />
        <SupportersSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
