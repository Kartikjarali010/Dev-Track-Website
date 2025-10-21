"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
    name: string
    url: string
    icon: LucideIcon
}

interface NavBarProps {
    items: NavItem[]
    className?: string
}

export function NavBar({ items, className }: NavBarProps) {
    const [activeTab, setActiveTab] = useState(items[0].name)
    const [isVisible, setIsVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY

            // Show navbar when scrolling up, hide when scrolling down
            if (scrollY < lastScrollY || scrollY < 100) {
                setIsVisible(true)
            } else if (scrollY > lastScrollY && scrollY > 100) {
                setIsVisible(false)
            }

            setLastScrollY(scrollY)

            // Update active tab based on scroll position
            const sections = ['about', 'events', 'members', 'contact']
            let currentSection = 'Home'

            for (const section of sections) {
                const element = document.getElementById(section)
                if (element) {
                    const rect = element.getBoundingClientRect()
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        currentSection = section.charAt(0).toUpperCase() + section.slice(1)
                        break
                    }
                }
            }

            setActiveTab(currentSection)
        }

        window.addEventListener("scroll", handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [lastScrollY])

    return (
        <div
            className={cn(
                "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6 transition-transform duration-300",
                !isVisible && "translate-y-full sm:translate-y-[-100%]",
                className,
            )}
        >
            <div className="flex items-center gap-3 bg-black/20 border border-white/20 backdrop-blur-lg py-1 px-1 rounded-full shadow-lg">
                {items.map((item) => {
                    const Icon = item.icon
                    const isActive = activeTab === item.name

                    return (
                        <Link
                            key={item.name}
                            href={item.url}
                            onClick={(e) => {
                                setActiveTab(item.name)
                                if (item.url.startsWith('#')) {
                                    e.preventDefault()
                                    const element = document.getElementById(item.url.substring(1))
                                    if (element) {
                                        element.scrollIntoView({ behavior: 'smooth' })
                                    }
                                } else if (item.url === '#') {
                                    e.preventDefault()
                                    window.scrollTo({ top: 0, behavior: 'smooth' })
                                }
                            }}
                            className={cn(
                                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors",
                                "text-white/80 hover:text-white",
                                isActive && "bg-white/20 text-white",
                            )}
                        >
                            <span className="hidden md:inline">{item.name}</span>
                            <span className="md:hidden">
                                <Icon size={18} strokeWidth={2.5} />
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="lamp"
                                    className="absolute inset-0 w-full bg-white/10 rounded-full -z-10"
                                    initial={false}
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                    }}
                                >
                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-t-full">
                                        <div className="absolute w-12 h-6 bg-white/30 rounded-full blur-md -top-2 -left-2" />
                                        <div className="absolute w-8 h-6 bg-white/30 rounded-full blur-md -top-1" />
                                        <div className="absolute w-4 h-4 bg-white/30 rounded-full blur-sm top-0 left-2" />
                                    </div>
                                </motion.div>
                            )}
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}
