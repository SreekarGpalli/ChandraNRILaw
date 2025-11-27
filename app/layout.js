import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
    title: 'NRI Lawyer in Andhra Pradesh | Chandra Law',
    description: 'Chandra Law, led by Advocate Chandra Sekhar Reddy Gownivaripalli (Practice since 1992) offers trusted, NRI-focused legal services in Property, Family, Inheritance, Civil & Criminal law from Anantapur, Andhra Pradesh.',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
            </head>
            <body className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}
