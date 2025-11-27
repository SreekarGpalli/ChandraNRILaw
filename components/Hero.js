import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
    return (
        <section className="relative bg-white overflow-hidden">
            <div className="container-custom py-20 lg:py-32">
                <ScrollReveal>
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6">
                            {/* PDF Citation: Headline */}
                            Legal Support for NRIs from India— Trusted, Experienced, Remote-Ready
                        </h1>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            {/* PDF Citation: Subheadline */}
                            Chandra Law helps NRIs resolve property, family and civil/criminal matters in Andhra Pradesh with clear communication, secure remote processes, and decades of local experience since 1992.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link
                                href="/contact"
                                className="btn-primary"
                                aria-label="Book a consultation"
                            >
                                Book an NRI Consultation
                            </Link>
                            <Link href="/contact" className="btn-secondary">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 -right-24 w-64 h-64 bg-secondary opacity-5 rounded-full blur-3xl"></div>
            </div>
        </section>
    );
}
