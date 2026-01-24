import Header from "../components/layout/Header";
import Hero from "../components/studio/Hero";
import Philosophy from '../components/studio/Philosophy.jsx'
import ProductGrid from '../components/studio/ProductGrid.js'
import TrustMetrics from "../components/studio/TrustMetrics.tsx";
import Process from "../components/studio/Process.tsx";
import BlogPreview from "../components/studio/BlogPreview.tsx";
import BlogGrid from "../components/studio/BlogGrid.tsx"
import FinalCTA from "../components/studio/FinalCTA.tsx";
import Footer from "../components/layout/Footer.tsx";

export default function Home(){
    return(
        <>
            <Header />
            <Hero />
            <Philosophy />
            <ProductGrid />
            <TrustMetrics />
            <Process />
            <BlogGrid />
            <FinalCTA />
            <Footer />
        </>
    );
}