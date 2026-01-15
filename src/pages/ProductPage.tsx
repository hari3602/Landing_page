import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.tsx";
// import ProductHero from "../components/product/ProductHero";
// import TrustStrip from "../components/product/TrustStrip";
// import ProblemOutcome from "../components/product/ProblemOutcome";
// import Benefits from "../components/product/Benefits";
// import ProductTour from "../components/product/ProductTour";
import Pricing from "../components/product/Pricing.tsx";
// import Testimonials from "../components/product/Testimonials";
// import CaseStudy from "../components/product/CaseStudy";
import FAQ from "../components/product/FAQ.tsx";
// import ProductFinalCTA from "../components/product/ProductFinalCTA";

export default function ProductPage() {
  return (
    <>
      <Header />
      {/* <ProductHero />
      <TrustStrip />
      <ProblemOutcome />
      <Benefits />
      <ProductTour /> */}
      <Pricing />
      {/* <Testimonials />
      <CaseStudy /> */}
      <FAQ />
      {/* <ProductFinalCTA /> */}
      <Footer />
    </>
  );
}
