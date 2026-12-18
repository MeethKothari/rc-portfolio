'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const links = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Service & Sales' },
    { href: '/support-plans', label: 'AMC & Support' },
    { href: '/contact', label: 'Contact' },
]

const Logo = () => (
    <Link href="/" className="relative h-12 w-20 shrink-0" aria-label="Rishabh Computers home">
        <Image src="/rc-logo.svg" alt="Rishabh Computers" fill className="object-contain" priority />
    </Link>
)

const CtaButton = ({ className = '', onClick }) => (
    <Link
        href="/contact"
        onClick={onClick}
        className={`rounded-xl bg-amber-400/90 px-4 py-2 text-xs sm:text-sm font-bold text-gray-900 shadow-xs transition hover:bg-amber-400 ${className}`}
    >
        Book Support
    </Link>
)

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    return (
        <div className="sticky top-4 z-50 max-w-360 mx-auto px-5 lg:px-25">
            {/* Desktop / tablet: 768px and above */}
            <nav className="hidden md:flex items-center justify-between rounded-3xl border border-amber-200/70 bg-white/70 px-6 py-3.5 shadow-sm backdrop-blur-md">
                <Logo />

                <div className="flex items-center gap-6 text-sm font-medium text-gray-800">
                    {links.map(({ href, label }) => (
                        <Link key={href} href={href} className="transition hover:text-amber-600">
                            {label}
                        </Link>
                    ))}
                </div>

                <CtaButton />
            </nav>

            {/* Mobile: below 768px */}
            <nav className="md:hidden rounded-3xl border border-amber-200/70 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-md">
                <div className="flex items-center justify-between">
                    <Logo />

                    <div className="flex items-center gap-2">
                        <CtaButton className="px-3 py-1.5" onClick={close} />

                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            className="grid h-10 w-10 place-items-center rounded-xl text-gray-900 transition hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-amber-500"
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                {open ? (
                                    <path d="M6 6l12 12M18 6L6 18" />
                                ) : (
                                    <path d="M4 7h16M4 12h16M4 17h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {open && (
                    <div id="mobile-menu" className="mt-3 flex flex-col border-t border-amber-200/70 pt-2 text-sm font-medium text-gray-800">
                        {links.map(({ href, label }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={close}
                                className="rounded-xl px-3 py-3 transition hover:bg-amber-50 hover:text-amber-600"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </div>
    )
}

export default Navbar