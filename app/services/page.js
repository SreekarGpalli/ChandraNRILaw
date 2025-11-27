import ScrollReveal from '../../components/ScrollReveal';

export const metadata = {
    title: 'NRI Legal Services in Andhra Pradesh | Chandra Law',
    description: 'Chandra Law provides NRI-focused legal services across Property, Family, Inheritance, Civil & Criminal law with remote consultations and trusted local representation.',
};

const serviceSections = [
    {
        id: 'property',
        title: 'Property & Real Estate Law',
        description: 'Expert property law services for NRIs — title checks, mutation, eviction, partition suits, EC retrieval, RERA complaints, and farm land compliance in Andhra Pradesh.',
        items: [
            'Property dispute resolution',
            'Illegal occupation / squatter eviction',
            'Sale & purchase assistance',
            'Title due diligence',
            'Partition of family property',
            'Mutation / Khata transfer',
            'EC (Encumbrance Certificate) retrieval',
            'RERA complaints',
            'Farm land laws compliance'
        ]
    },
    {
        id: 'family',
        title: 'Family & Matrimonial Law',
        description: 'Compassionate, firm family law services for NRIs: divorce (mutual & contested), child custody, foreign decree recognition, domestic violence protection and maintenance matters.',
        items: [
            'Divorce (mutual & contested)',
            'Child custody',
            'Domestic violence (498A and PWDVA)',
            'Marriage registration & recognition',
            'Annulment & bigamy cases',
            'Maintenance / alimony',
            'Adoption & surrogacy'
        ]
    },
    {
        id: 'inheritance',
        title: 'Inheritance & Succession',
        description: 'Expert will drafting, probate, succession certificates, and ancestral property guidance for NRIs in Andhra Pradesh. Prevent disputes with clear estate planning.',
        items: [
            'Will drafting',
            'Probate',
            'Succession certificate & legal heir certificate',
            'Family settlement deeds',
            'Ancestral property claims',
            'Contesting fraudulent wills'
        ]
    },
    {
        id: 'civil',
        title: 'Civil Litigation',
        description: 'Aggressive and careful civil litigation services for NRIs: property suits, specific performance, money recovery, and encroachment matters in Andhra Pradesh.',
        items: [
            'Property suits & specific performance',
            'Money recovery',
            'Builder fraud & delays',
            'Defamation',
            'Encroachment cases'
        ]
    },
    {
        id: 'criminal',
        title: 'Criminal Law',
        description: 'Skilled criminal law defense for NRIs facing charges in Andhra Pradesh: bail, anticipatory bail, cybercrime defense, false FIRs, and fraud defenses.',
        items: [
            'Defense for NRIs',
            'Fraud, forgery & trespass',
            'Bail & anticipatory bail',
            'Cybercrime',
            'False FIR defense'
        ]
    },
    {
        id: 'documentation',
        title: 'Documentation & Attestation',
        description: 'Secure drafting and attestation services for NRIs — Power of Attorney, affidavits, apostille and consular legalization, property documents, and name change gazette.',
        items: [
            'Power of Attorney (POA)',
            'Affidavits',
            'Apostille / Consulate Attestation',
            'Property documents',
            'Name change / Gazette',
            'Foreign marriage/divorce registration'
        ]
    }
];

export default function Services() {
    return (
        <div className="bg-white">
            <div className="bg-neutral-50 py-16">
                <div className="container-custom">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-4">NRI Legal Services</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        {/* PDF Citation: Hub Intro */}
                        NRIs often need a lawyer who understands both the law and the practical problems of being geographically distant. We provide dedicated support for each area.
                    </p>
                </div>
            </div>

            <div className="container-custom py-20">
                <div className="space-y-24">
                    {serviceSections.map((section, index) => (
                        <ScrollReveal key={section.id} id={section.id} className="scroll-mt-24">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-100 pb-12 last:border-0">
                                <div className="md:col-span-1">
                                    <h2 className="text-2xl font-bold text-primary mb-4">{section.title}</h2>
                                    <p className="text-gray-600">{section.description}</p>
                                </div>
                                <div className="md:col-span-2">
                                    <h3 className="text-lg font-semibold text-neutral-900 mb-4">Core Services</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {section.items.map((item, i) => (
                                            <div key={i} className="flex items-start">
                                                <span className="text-secondary mr-2">•</span>
                                                <span className="text-gray-700">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </div>
    );
}
