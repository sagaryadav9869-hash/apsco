// ─────────────────────────────────────────────────────────────────────────────
//  Landing Page — assembles all public sections
// ─────────────────────────────────────────────────────────────────────────────
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import WhyChooseUs from '../components/WhyChooseUs'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

export default function LandingPage() {
    return (
        <>
            <Navbar />
            <main>
                <HeroSection />
                <AboutSection />
                <ServicesSection />
                <WhyChooseUs />
                <ContactSection />
            </main>
            <Footer />
        </>
    )
}
