import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

const services = [
    {
        title: 'Property & Real Estate',
        description: 'Title due diligence, partition suits, eviction of illegal occupants, mutation & EC retrieval.',
        link: '/services#property',
    },
    {
        title: 'Family & Matrimonial',
        description: 'Divorce, child custody, domestic violence protection (498A, PWDVA), foreign decree recognition.',
        link: '/services#family',
    },
    {
        title: 'Inheritance & Succession',
        description: 'Will drafting, probate, succession certificates, contesting fraudulent wills.',
        link: '/services#inheritance',
    },
    {
        title: 'Civil & Criminal',
        description: 'Money recovery, specific performance, bail, cybercrime defense.',
        link: '/services#civil',
    },
    {
        title: 'Documentation & Attestation',
        description: 'POA, affidavits, apostille & consular attestation, name change gazette.',
        link: '/services#documentation',
    },
];

export default function ServicesList() {
    return (
        <section className="py-20 bg-neutral-50">
            <div className="container-custom">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-4">Our Practice Areas</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Comprehensive legal support tailored for Non-Resident Indians.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ScrollReveal key={index} className={`delay-${index * 100}`}>
                            <Link href={service.link} className="block group h-full">
                                <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow h-full border border-gray-100">
                                    <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {service.description}
                                    </p>
                                </div>
                            </Link>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
