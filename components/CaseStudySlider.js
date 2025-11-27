'use client';
import { useRef } from 'react';

const caseStudies = [
    {
        title: 'International Interpol Warrant',
        description: 'Successfully navigated complex international legal protocols to resolve an Interpol Red Notice for an NRI client, preventing extradition and clearing their name.',
    },
    {
        title: 'Foreign Divorce Recognition',
        description: 'Facilitated the recognition of a US divorce decree in Indian family court, resolving a long-standing matrimonial dispute.',
    },
    {
        title: 'False Money Claims FIR',
        description: 'Quashed a malicious FIR filed against a US-based NRI involving fabricated financial claims, protecting the client from harassment and travel restrictions.',
    },
    {
        title: 'Civil Money Recovery',
        description: 'Recovered significant dues for an NRI investor from a defaulting builder through strategic civil litigation.',
    },
];

export default function CaseStudySlider() {
    const scrollRef = useRef(null);

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container-custom">
                <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">Representative Matters</h2>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto pb-8 snap-x snap-mandatory gap-6 no-scrollbar"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {caseStudies.map((study, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-80 md:w-96 snap-center bg-neutral-50 p-8 rounded-xl border border-gray-100"
                        >
                            <h3 className="text-lg font-bold text-primary mb-3">{study.title}</h3>
                            <p className="text-gray-600">{study.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
