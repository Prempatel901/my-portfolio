'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import TextReveal from './TextReveal'
import { useTheme } from './ThemeProvider'

function ThemeToggle({ className = '' }) {
    const { theme, toggleTheme, mounted } = useTheme()
    const isDark = theme === 'dark'

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`
                group relative inline-flex items-center gap-2
                h-8 px-2.5 rounded-full
                border border-[var(--border-subtle)]
                hover:border-[var(--border-strong)]
                bg-[var(--pill-bg)]
                text-[var(--text-primary)]
                transition-all duration-300
                cursor-pointer
                ${className}
            `}
        >
            <span className="relative w-3.5 h-3.5 flex items-center justify-center overflow-hidden">
                {/* Sun */}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`
                        w-3.5 h-3.5 absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                        ${mounted && isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}
                    `}
                >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>

                {/* Moon */}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`
                        w-3.5 h-3.5 absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                        ${!mounted || !isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}
                    `}
                >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
            </span>

            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                {mounted ? (isDark ? 'LIGHT' : 'DARK') : 'MODE'}
            </span>
        </button>
    )
}

function Navbar() {
    const [open, setOpen] = useState(false)
    const [scrollProgress, setScrollProgress] = useState(0)

    const links = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Skills', href: '/#skills' },
        { name: 'Projects', href: '/#projects' },
        { name: 'Contact', href: '/#contact' },
    ]

    useEffect(() => {
        const onScroll = () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            if (docHeight <= 0) {
                setScrollProgress(0)
                return
            }
            setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)))
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header className="
            fixed top-0 left-0 z-[100]
            w-full
            bg-[var(--bg-nav)]
            backdrop-blur-xl
            text-[var(--text-primary)]
            border-b border-[var(--border-subtle)]
            transition-colors duration-300
        ">
            {/* Scroll progress hairline */}
            <div
                aria-hidden="true"
                style={{ transform: `scaleX(${scrollProgress})` }}
                className="
                    absolute bottom-0 left-0 right-0 h-[1.5px]
                    bg-[var(--text-primary)]
                    origin-left
                    pointer-events-none
                    opacity-70
                "
            />

            {/* MAIN NAVBAR */}
            <div className="
                relative
                h-[68px] md:h-[76px]
                px-5 md:px-10 lg:px-12
                flex items-center justify-between
            ">
                {/* LOGO */}
                <TextReveal splitBy="chars">
                    <Link
                        href="/"
                        className="group flex items-center gap-3 pr-2"
                        onClick={() => setOpen(false)}
                    >
                        <span className="
                            text-base md:text-lg
                            font-medium
                            tracking-[-0.04em]
                        ">
                            PREM PATEL
                        </span>

                        <span className="
                            w-1.5 h-1.5
                            rounded-full
                            bg-[var(--text-primary)]
                            transition-transform
                            duration-300
                            group-hover:scale-150
                        "/>
                    </Link>
                </TextReveal>

                {/* DESKTOP NAVIGATION */}
                <nav className="
                    hidden md:flex
                    items-center
                    gap-7 lg:gap-11
                ">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="
                                relative
                                py-2
                                text-[12px] lg:text-[13px]
                                tracking-wide
                                text-[var(--text-secondary)]
                                hover:text-[var(--text-primary)]
                                transition-colors
                                duration-300
                                group
                            "
                        >
                            {link.name}

                            <span className="
                                absolute
                                bottom-0 left-0
                                w-0 h-[1px]
                                bg-[var(--text-primary)]
                                transition-all
                                duration-300
                                group-hover:w-full
                            "/>
                        </Link>
                    ))}
                </nav>

                {/* RIGHT SIDE */}
                <div className="
                    hidden md:flex
                    items-center gap-4
                ">
                    <div className="flex items-center gap-2.5">
                        <span className="relative flex w-2 h-2">
                            <span className="
                                absolute inline-flex
                                w-full h-full
                                rounded-full
                                bg-emerald-500
                                opacity-55
                                animate-ping
                            "/>
                            <span className="
                                relative inline-flex
                                w-2 h-2
                                rounded-full
                                bg-emerald-500
                            "/>
                        </span>

                        <span className="
                            text-[9px]
                            tracking-[0.15em]
                            text-[var(--text-muted)]
                        ">
                            AVAILABLE FOR WORK
                        </span>
                    </div>

                    <ThemeToggle />
                </div>

                {/* MOBILE CONTROLS */}
                <div className="md:hidden flex items-center gap-3">
                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        className="
                            flex items-center gap-2.5
                            text-[11px]
                            tracking-[0.15em]
                            uppercase
                            cursor-pointer
                            py-1
                        "
                    >
                        <span>{open ? 'CLOSE' : 'MENU'}</span>

                        <span className="flex flex-col gap-[5px] w-5">
                            <span className={`
                                h-[1px] w-full bg-[var(--text-primary)]
                                transition-transform duration-300
                                ${open ? 'translate-y-[3px] rotate-45' : ''}
                            `}/>
                            <span className={`
                                h-[1px] w-full bg-[var(--text-primary)]
                                transition-transform duration-300
                                ${open ? '-translate-y-[3px] -rotate-45' : ''}
                            `}/>
                        </span>
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            <div className={`
                md:hidden
                absolute top-full left-0
                w-full
                bg-[var(--bg-primary)]
                border-b border-[var(--border-subtle)]
                overflow-hidden
                transition-all duration-500
                ease-[cubic-bezier(0.76,0,0.24,1)]
                ${open
                    ? 'max-h-[560px] opacity-100 visible'
                    : 'max-h-0 opacity-0 invisible'
                }
            `}>
                <div className="px-6 pt-7 pb-9">
                    <div className="flex items-center justify-between mb-6">
                        <span className="text-[9px] tracking-[0.2em] text-[var(--text-muted)]">
                            NAVIGATION / 2026
                        </span>
                        <span className="flex items-center gap-2 text-[9px] tracking-[0.15em] text-[var(--text-muted)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            AVAILABLE
                        </span>
                    </div>

                    <nav className="flex flex-col">
                        {links.map((link, index) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                style={{
                                    transitionDelay: open ? `${index * 60}ms` : '0ms'
                                }}
                                className={`
                                    flex items-center
                                    justify-between
                                    py-4
                                    border-t border-[var(--border-subtle)]
                                    text-2xl sm:text-3xl
                                    tracking-[-0.04em]
                                    text-[var(--text-primary)]
                                    transition-all duration-300
                                    ${open
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-4 opacity-0'
                                    }
                                `}
                            >
                                <span>{link.name}</span>
                                <span className="text-base text-[var(--text-muted)]">↗</span>
                            </Link>
                        ))}
                    </nav>

                    <div className="
                        flex justify-between
                        mt-8 pt-5
                        border-t border-[var(--border-subtle)]
                        text-[9px]
                        tracking-[0.15em]
                        text-[var(--text-muted)]
                    ">
                        <span>PREM PATEL</span>
                        <span>PORTFOLIO © 2026</span>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar
