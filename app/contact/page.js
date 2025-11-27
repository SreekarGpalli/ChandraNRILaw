import ScrollReveal from '../../components/ScrollReveal';
import CalendlyWidget from '../../components/CalendlyWidget';

export const metadata = {
    title: 'Contact Chandra Law | NRI Lawyer in Anantapur',
    description: 'Contact Advocate Chandra Sekhar Reddy Gownivaripalli for NRI legal help. Book via Calendly, WhatsApp or email. Office: Anantapur, Andhra Pradesh.',
};

export default function Contact() {
    return (
        <div className="bg-white">
            <div className="bg-neutral-50 py-16">
                <div className="container-custom">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-4">Contact Us</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        Get in touch for trusted legal support. We prioritize clear communication and remote accessibility for NRIs.
                    </p>
                </div>
            </div>

            <div className="container-custom py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <ScrollReveal>
                            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Get in Touch</h2>

                            <div className="space-y-6 mb-12">
                                <div>
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">Phone / WhatsApp</h3>
                                    <p className="text-gray-600">
                                        <a href="https://wa.me/919440982343" className="text-primary hover:underline">+91 9440982343</a>
                                        <span className="block text-sm text-gray-500 mt-1">(WhatsApp messages receive priority for quick clarifications)</span>
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">Email</h3>
                                    <p className="text-gray-600">
                                        <a href="mailto:ChandraNRILaw@outlook.com" className="text-primary hover:underline">ChandraNRILaw@outlook.com</a>
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-1">Office Address</h3>
                                    <p className="text-gray-600">
                                        Anantapur, Andhra Pradesh
                                    </p>
                                </div>
                            </div>

                            <div className="bg-neutral-50 p-6 rounded-xl border border-gray-100 mb-8">
                                <h3 className="text-lg font-bold text-neutral-900 mb-3">Emergency / Urgent Matters</h3>
                                <p className="text-gray-600 text-sm">
                                    For urgent legal emergencies (arrest, FIR, immediate eviction), message WhatsApp +91 9440982343 with “URGENT” in the subject line and a brief description.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>

                    <div>
                        <ScrollReveal className="delay-200">
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full min-h-[600px]">
                                <CalendlyWidget />
                            </div>
                        </ScrollReveal>
                    </div>
                </div>

                <div className="mt-20">
                    <h2 className="text-2xl font-bold text-neutral-900 mb-6">Office Location</h2>
                    <div className="w-full h-96 bg-gray-200 rounded-xl overflow-hidden relative">
                        {/* Google Maps Embed Placeholder */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3859.226685606766!2d77.5988!3d14.6819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQwJzU0LjgiTiA3N8KwMzUnNTUuNyJF!5e0!3m2!1sen!2sin!4v1631234567890!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Office Location Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
