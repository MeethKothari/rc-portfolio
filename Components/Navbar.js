import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <header className="sticky top-4 z-50 max-w-360 mx-auto px-5 lg:px-25">
            <nav className="flex items-center justify-between rounded-3xl border border-amber-200/70 bg-white/70 px-6 py-3.5 shadow-sm backdrop-blur-md">
                {/* Logo */}
                <Link href="/" className="font-bold tracking-tight text-gray-900">
                    Logo
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-800">
                    <Link href="/" className="transition hover:text-amber-600">Home</Link>
                    <Link href="/services" className="transition hover:text-amber-600">Service & Sales</Link>
                    <Link href="/support-plans" className="transition hover:text-amber-600">AMC & Support</Link>
                    <Link href="/contact" className="transition hover:text-amber-600">Contact</Link>
                </div>

                {/* Yellow CTA Button */}
                <Link
                    href="/contact"
                    className="rounded-xl bg-amber-400/90 px-4 py-2 text-sm font-bold text-gray-900 shadow-xs transition hover:bg-amber-400"
                >
                    Book Support
                </Link>
            </nav>
        </header>
    )
}

export default Navbar