
'use client'

import { useState } from 'react'
import Link from 'next/link'
import TextReveal from './TextReveal'

function Navbar() {
    const [open, setOpen] = useState(false)

    const links = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ]

    return (
        <header className="
            fixed top-0 left-0 z-[100]
            w-full
            bg-[#F1F1EF]/90
            backdrop-blur-xl
            text-[#111]
            border-b border-black/[0.08]
        ">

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
                        bg-black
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
                    gap-8 lg:gap-12
                ">
                    {links.map((link, index) => (

                        <Link
                            key={link.name}
                            href={link.href}
                            className="
                                relative
                                py-2
                                text-[12px] lg:text-[13px]
                                tracking-wide
                                text-black/60
                                hover:text-black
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
                                bg-black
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
                    items-center gap-3
                ">

                    <span className="
                        relative flex
                        w-2 h-2
                    ">
                        <span className="
                            absolute inline-flex
                            w-full h-full
                            rounded-full
                            bg-green-500
                            opacity-50
                            animate-ping
                        "/>

                        <span className="
                            relative inline-flex
                            w-2 h-2
                            rounded-full
                            bg-green-600
                        "/>
                    </span>

                    <span className="
                        text-[9px]
                        tracking-[0.15em]
                        text-black/50
                    ">
                        AVAILABLE FOR WORK
                    </span>

                </div>


                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    className="
                        md:hidden
                        flex items-center gap-3
                        text-[11px]
                        tracking-[0.15em]
                        uppercase
                    "
                >

                    <span>
                        {open ? 'CLOSE' : 'MENU'}
                    </span>

                    <span className="
                        flex flex-col
                        gap-[5px]
                        w-5
                    ">

                        <span className={`
                            h-[1px] w-full bg-black
                            transition-transform duration-300
                            ${open ? 'translate-y-[3px] rotate-45' : ''}
                        `}/>

                        <span className={`
                            h-[1px] w-full bg-black
                            transition-transform duration-300
                            ${open ? '-translate-y-[3px] -rotate-45' : ''}
                        `}/>

                    </span>

                </button>

            </div>


            {/* MOBILE MENU */}
            <div className={`
                md:hidden
                absolute top-full left-0
                w-full
                bg-[#F1F1EF]
                border-b border-black/10
                overflow-hidden
                transition-all duration-500
                ease-[cubic-bezier(0.76,0,0.24,1)]
                ${open
                    ? 'max-h-[500px] opacity-100 visible'
                    : 'max-h-0 opacity-0 invisible'
                }
            `}>

                <div className="
                    px-6 pt-8 pb-10
                ">

                    <div className="
                        text-[9px]
                        tracking-[0.2em]
                        text-black/40
                        mb-7
                    ">
                        NAVIGATION / 2026
                    </div>


                    <nav className="
                        flex flex-col
                    ">

                        {links.map((link, index) => (

                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                style={{
                                    transitionDelay: open
                                        ? `${index * 70}ms`
                                        : '0ms'
                                }}
                                className={`
                                    flex items-center
                                    justify-between
                                    py-4
                                    border-t border-black/10
                                    text-3xl
                                    tracking-[-0.05em]
                                    transition-all duration-300
                                    ${open
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-5 opacity-0'
                                    }
                                `}
                            >

                                <span>{link.name}</span>

                                <span className="
                                    text-base
                                    text-black/30
                                ">
                                    ↗
                                </span>

                            </Link>

                        ))}

                    </nav>


                    <div className="
                        flex justify-between
                        mt-10 pt-5
                        border-t border-black/10
                        text-[9px]
                        tracking-[0.15em]
                        text-black/40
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
