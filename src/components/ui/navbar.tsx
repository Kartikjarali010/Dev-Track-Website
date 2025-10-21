'use client'

import { Home, Users, Calendar, User, Mail } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"

export function Navbar() {
    const navItems = [
        {
            name: 'Home',
            url: '#',
            icon: Home
        },
        {
            name: 'About',
            url: '#about',
            icon: Users
        },
        {
            name: 'Events',
            url: '#events',
            icon: Calendar
        },
        {
            name: 'Members',
            url: '#members',
            icon: User
        },
        {
            name: 'Contact',
            url: '#contact',
            icon: Mail
        }
    ]

    return <NavBar items={navItems} />
}
