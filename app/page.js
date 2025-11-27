import Link from 'next/link';
import Hero from '../components/Hero';
import ServicesList from '../components/ServicesList';
import CaseStudySlider from '../components/CaseStudySlider';
import StickySection from '../components/StickySection';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />

            <ServicesList />

            <StickySection />

            <CaseStudySlider />

            <section className="py-20 bg-primary text-white text-center">
                <div className="container-custom">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-6">Ready to Resolve Your Legal Matters?</h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Schedule a consultation today to discuss your property, family, or civil litigation needs in Andhra Pradesh.
                        </p>
                        <Link
                            href="/contact"
                            className="btn-secondary"
                        >
                            Book an NRI Consultation
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
