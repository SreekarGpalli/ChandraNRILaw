'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function StickySection() {
    return (
        <section className="py-20 bg-neutral-900 text-white">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="lg:w-1/2">
                        <div className="sticky top-32">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why NRIs Choose Us</h2>
                            <p className="text-gray-400 text-lg mb-8">
                                We bridge the gap between your location and Indian legal systems with technology and trust.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <span className="text-secondary mr-3">✓</span>
                                    <span>Remote-first workflows (secure uploads, Calendly)</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-secondary mr-3">✓</span>
                                    <span>Clear language & updates (no legalese)</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-secondary mr-3">✓</span>
                                    <span>Local court experience in Anantapur & Rayalaseema</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-secondary mr-3">✓</span>
                                    <span>Trust & confidentiality</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:w-1/2 space-y-24">
                        <div className="bg-neutral-800 p-8 rounded-xl">
                            <h3 className="text-xl font-bold mb-4">Secure Documentation</h3>
                            <p className="text-gray-400">
                                We use pCloud for secure file uploads and Microsoft Forms for intake, ensuring your sensitive documents are handled with the highest level of security.
                            </p>
                        </div>
                        <div className="bg-neutral-800 p-8 rounded-xl">
                            <h3 className="text-xl font-bold mb-4">Transparent Communication</h3>
                            <p className="text-gray-400">
                                No more chasing your lawyer. We provide clear milestone-based communication so you always know your case status from abroad.
                            </p>
                        </div>
                        <div className="bg-neutral-800 p-8 rounded-xl">
                            <h3 className="text-xl font-bold mb-4">Decades of Experience</h3>
                            <p className="text-gray-400">
                                With practice since 1992, we combine deep local knowledge of courts and registries with modern remote support.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
