import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.tsx";
import ProductHero from "../components/product/ProductHero.tsx";
import TrustStrip from "../components/product/TrustStrip";
import ProblemOutcome from "../components/product/ProblemOutcome.tsx";
import Benefits from "../components/product/Benefits.tsx";
import HowItWorks from "../components/product/HowItWorks.tsx";
import ProductTour from "../components/product/ProductTour.tsx";
import Pricing from "../components/product/Pricing.tsx";
import Testimonials from "../components/product/Testimonials.tsx";
import CaseStudy from "../components/product/CaseStudy.tsx";
import FAQ from "../components/product/FAQ.tsx";
import ProductFinalCTA from "../components/product/ProductFinalCTA.tsx";

export default function ProductPage() {
  return (
    <>
      <Header />
      <ProductHero />
      <TrustStrip />
      <ProblemOutcome />
      <Benefits />
      <ProductTour />
      <Pricing />
      <Testimonials />
      <CaseStudy />
      <FAQ />
      <ProductFinalCTA />
      <Footer />
    </>
  );
}
