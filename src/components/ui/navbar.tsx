'use client'

import { useState } from 'react'
import Link from 'next/link'

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-white text-xl font-bold">
                            Dev Track Club
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <button
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Home
                            </button>
                            <button
                                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                About
                            </button>
                            <button
                                onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Events
                            </button>
                            <button
                                onClick={() => document.getElementById('members')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Members
                            </button>
                            <button
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Contact
                            </button>
                        </div>
                    </div>


                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-white hover:text-gray-300 inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isMenuOpen ? (
                                <svg
                                    className="block h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="block h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/40 backdrop-blur-md">
                        <button
                            onClick={() => {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                setIsMenuOpen(false);
                            }}
                            className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                        >
                            Home
                        </button>
                        <button
                            onClick={() => {
                                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                                setIsMenuOpen(false);
                            }}
                            className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                        >
                            About
                        </button>
                        <button
                            onClick={() => {
                                document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
                                setIsMenuOpen(false);
                            }}
                            className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                        >
                            Events
                        </button>
                        <button
                            onClick={() => {
                                document.getElementById('members')?.scrollIntoView({ behavior: 'smooth' });
                                setIsMenuOpen(false);
                            }}
                            className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                        >
                            Members
                        </button>
                        <button
                            onClick={() => {
                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                setIsMenuOpen(false);
                            }}
                            className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                        >
                            Contact
                        </button>
                    </div>
                </div>
            )}
        </nav>
    )
}
