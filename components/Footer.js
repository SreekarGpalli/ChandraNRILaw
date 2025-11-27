import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-neutral-900 text-white pt-12 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-xl font-bold mb-4">Chandra Law</h3>
                        <p className="text-gray-400 mb-4 max-w-md">
                            {/* PDF Citation: Tagline */}
                            Trusted Legal Bridge for NRIs — Local Expertise, Remote Support.
                        </p>
                        <div className="space-y-2 text-gray-400">
                            <p>Advocate Chandra Sekhar Reddy Gownivaripalli</p>
                            <p>Practice Since: 1992</p>
                            <p>Anantapur, Andhra Pradesh</p>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
                            <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <a href="mailto:ChandraNRILaw@outlook.com" className="hover:text-white transition-colors">
                                    ChandraNRILaw@outlook.com
                                </a>
                            </li>
                            <li>
                                <a href="https://wa.me/919440982343" className="hover:text-white transition-colors">
                                    +91 9440982343
                                </a>
                            </li>
                            <li>
                                <a href="https://www.linkedin.com/in/chandra-sekhar-reddy-gownivaripalli-883021398/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    LinkedIn Profile
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Chandra Law. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
