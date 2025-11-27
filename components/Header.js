import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container-custom flex justify-between items-center h-20">
                <div className="flex-shrink-0 flex items-center">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full">
                            {/* PDF Citation: Logo alt: "Chandra Law — Advocate Chandra Sekhar Reddy Gownivaripalli" */}
                            <Image
                                src="/assets/Website_Logo.jpg"
                                alt="Chandra Law — Advocate Chandra Sekhar Reddy Gownivaripalli"
                                fill
                                className="object-cover"
                                sizes="40px"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-xl text-primary tracking-tight">Chandra Law</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wider hidden sm:block">Trusted Legal Bridge for NRIs</span>
                        </div>
                    </Link>
                </div>

                <nav className="hidden md:flex space-x-8">
                    <Link href="/" className="text-gray-700 hover:text-primary font-medium transition-colors">Home</Link>
                    <Link href="/about" className="text-gray-700 hover:text-primary font-medium transition-colors">About</Link>
                    <Link href="/services" className="text-gray-700 hover:text-primary font-medium transition-colors">Services</Link>
                    <Link href="/contact" className="text-gray-700 hover:text-primary font-medium transition-colors">Contact</Link>
                </nav>

                <div className="flex items-center">
                    <a
                        href={process.env.NEXT_PUBLIC_CALENDLY_URL || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary py-2 px-4 text-sm"
                    >
                        Book Consultation
                    </a>
                </div>
            </div>
        </header>
    )
}
