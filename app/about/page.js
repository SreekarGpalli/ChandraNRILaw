import Image from 'next/image';
import ScrollReveal from '../../components/ScrollReveal';
import { Building2, Users, Scale, Globe, Award, CheckCircle2, FileCheck, Gavel, ShieldCheck } from 'lucide-react';

export const metadata = {
    title: 'About Chandra Sekhar Reddy Gownivaripalli | Chandra Law',
    description: 'Learn about Chandra Sekhar Reddy Gownivaripalli — over 30 years practicing law in Andhra Pradesh, helping NRIs with property, family, civil, and criminal matters.',
};

export default function About() {
    const expertise = [
        {
            title: "Property & Land Law",
            description: "AP land laws, Adangal, ROR-1B, encumbrance, title verification, partition suits",
            icon: Building2
        },
        {
            title: "Family Law",
            description: "Divorce, succession, will drafting, probate, legal heir certificates",
            icon: Users
        },
        {
            title: "Civil & Criminal Litigation",
            description: "Cheating cases, property fraud, criminal complaints, civil disputes",
            icon: Scale
        },
        {
            title: "NRI Legal Services",
            description: "Remote representation, POA, documentation, cross-border legal coordination",
            icon: Globe
        }
    ];

    const achievements = [
        { text: "20+ years of legal practice", icon: Award },
        { text: "500+ clients served worldwide", icon: Award },
        { text: "85% success rate in Cases till date", icon: Award },
        { text: "Handled 200+ cases.", icon: Award },
        { text: "Successfully represented clients in multiple courts", icon: Award },
        { text: "Zero complaints with Bar Council", icon: Award },
    ];

    return (
        <div className="bg-white">
            <div className="bg-neutral-50 py-16">
                <div className="container-custom">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-4">About Us</h1>
                    <p className="text-xl text-gray-600 max-w-3xl">
                        {/* PDF Citation: Mission */}
                        To provide transparent, trustworthy legal services to NRIs and local clients — blending deep local experience with modern, remote-first processes.
                    </p>
                </div>
            </div>

            <div className="container-custom py-20">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    <div className="md:w-1/3">
                        <ScrollReveal>
                            <div className="relative rounded-xl overflow-hidden shadow-lg aspect-[3/4]">
                                {/* PDF Citation: Profile alt: "Advocate Chandra Sekhar Reddy Gownivaripalli, founder of Chandra Law" */}
                                <Image
                                    src="/assets/Website_Profile.jpg"
                                    alt="Advocate Chandra Sekhar Reddy Gownivaripalli, founder of Chandra Law"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    aria-describedby="profile-caption"
                                />
                            </div>
                            <p id="profile-caption" className="mt-4 text-sm text-gray-500 text-center italic">
                                {/* PDF Citation: Caption */}
                                Adv. Chandra Sekhar Reddy Gownivaripalli — Practice since 1992
                            </p>
                        </ScrollReveal>
                    </div>

                    <div className="md:w-2/3">
                        <ScrollReveal className="delay-200">
                            <h2 className="text-3xl font-bold text-neutral-900 mb-6">Chandra Sekhar Reddy Gownivaripalli</h2>
                            <div className="prose prose-lg text-gray-600">
                                <p className="mb-6">
                                    {/* PDF Citation: Bio */}
                                    With a legal practice beginning in 1992, Advocate Chandra Sekhar Reddy Gownivaripalli combines decades of courtroom experience with a practical, client-first approach. Based in Anantapur, he represents clients across Rayalaseema and Andhra Pradesh and is dedicated to assisting NRIs — providing clear advice, efficient documentation, and trusted local representation.
                                </p>

                                <h3 className="text-xl font-bold text-neutral-900 mb-4">Experience & Specialization</h3>
                                <ul className="list-disc pl-5 space-y-2 mb-8">
                                    <li>Practicing advocate since 1992 with extensive experience in property disputes, family law, succession matters, civil litigation and criminal defense.</li>
                                    <li>Special focus on NRI legal needs: property title due diligence, POAs, apostille/attestation, cross-border decree recognition.</li>
                                </ul>

                                <h3 className="text-xl font-bold text-neutral-900 mb-4">Regions Served</h3>
                                <p className="mb-6">
                                    Primary bases: Anantapur & Rayalaseema. Serves across: Andhra Pradesh — with remote support to NRIs worldwide.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>

            {/* New Sections */}
            <div className="bg-white py-20">
                <div className="container-custom">
                    <ScrollReveal>
                        <h2 className="text-center text-gray-500 mb-12 uppercase tracking-wider text-sm">Areas of Expertise</h2>
                        <div className="grid md:grid-cols-2 gap-6 mb-20">
                            {expertise.map((item, index) => (
                                <div key={index} className="bg-neutral-50 p-6 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                                            <item.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                                            <p className="text-gray-600 text-sm">{item.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h2 className="text-center text-gray-500 mb-12 uppercase tracking-wider text-sm">Professional Achievements</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {achievements.map((item, index) => (
                                <div key={index} className="bg-neutral-50 p-6 rounded-xl border border-gray-100 flex items-center gap-4">
                                    <item.icon className="w-5 h-5 text-green-600 flex-shrink-0" />
                                    <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
}
