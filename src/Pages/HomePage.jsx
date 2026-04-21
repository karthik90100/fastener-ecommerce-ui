import Hero from "../components/Hero"
import About from "../components/Home_components/About.jsx"
import Products from "../components/Home_components/Products.jsx"
import Solutions from "../components/Home_components/Solutions.jsx"
import WhyChoose from "../components/Home_components/WhyChoose.jsx"
import Clients from "../components/Home_components/ClinetLogos.jsx"
import Footer from "../components/Footer"
import CTA from "../components/Home_components/CTA.jsx"
import TestimonialsSection from "../components/Home_components/Whatpeopleask.jsx"

export default function Home() {
    return (
        <>
            <Hero />
            <Clients />
            <Products />
            <About />
            <Solutions />
            <WhyChoose />
            <CTA />
            <TestimonialsSection />
        </>
    )
}