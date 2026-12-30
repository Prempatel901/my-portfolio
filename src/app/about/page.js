'use client'

import { useRef } from 'react'
import Link from 'next/link'
import TextReveal from '@/components/TextReveal'
import FooterPage from '@/components/FooterPage'
import gsap, { useGSAP } from '@/libs/gsap'

const highlights = [
    {
        index: '01',
        title: 'Full Stack Architecture',
        detail: 'Designing end-to-end systems from React/Next.js interfaces to Express APIs, auth flows, and databases.',
    },
    {
        index: '02',
        title: 'Motion & Craft',
        detail: 'Combining GSAP, Lenis, and purposeful typography to make web applications feel tactile and responsive.',
    },
    {
        index: '03',
        title: 'Systems Mindset',
        detail: 'Strong foundation in C/C++, data structures, and clean modular code built for maintainability.',
    },
]

export default function AboutPage() {
    const containerRef = useRef(null)

    useGSAP(() => {
        gsap.from('.about-reveal', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
        })
    }, { scope: containerRef })

    return (
        <main
            ref={containerRef}
            className="min-h-screen w-full bg-[var(--bg-primary)] text-[var(--text-primary)] pt-[68px] md:pt-[76px] transition-colors duration-300"
        >
            <section className="px-5 sm:px-8 md:px-10 lg:px-12 py-14 md:py-20">
                <div className="about-reveal flex items-center justify-between border-b border-[var(--border-subtle)] pb-5 mb-12">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[var(--text-muted)] uppercase">
                        00 — ABOUT ME
                    </span>
                    <Link
                        href="/"
                        className="text-[10px] font-mono tracking-[0.18em] uppercase text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                        ← Back Home
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                    <div className="lg:col-span-7">
                        <TextReveal splitBy="words">
                            <h1 className="text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.05em] font-medium">
                                Crafting fast, thoughtful web products<span className="text-[var(--text-muted)]">.</span>
                            </h1>
                        </TextReveal>

                        <p className="about-reveal mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                            I&apos;m Prem Patel, a Full Stack Developer focused on building modern, responsive, and
                            engaging web applications. I enjoy bridging clean visual design with solid backend
                            engineering—from interactive frontends in React and Next.js to reliable APIs in Node.js.
                        </p>

                        <div className="about-reveal mt-10 flex flex-wrap gap-6 text-xs font-mono uppercase tracking-[0.16em]">
                            <Link
                                href="/#projects"
                                className="px-5 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-85 transition-opacity"
                            >
                                View Projects ↗
                            </Link>
                            <Link
                                href="/#skills"
                                className="px-5 py-3 rounded-full border border-[var(--border-strong)] hover:bg-[var(--surface-hover)] transition-colors"
                            >
                                Explore Skills
                            </Link>
                        </div>
                    </div>

                    <div className="about-reveal lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] pt-8 lg:pt-0 lg:pl-10 gap-8">
                        {highlights.map((item) => (
                            <div key={item.index} className="border-b border-[var(--border-subtle)] pb-6 last:border-b-0 last:pb-0">
                                <span className="text-[10px] font-mono tracking-[0.2em] text-[var(--text-muted)]">
                                    {item.index}
                                </span>
                                <h2 className="mt-2 text-xl font-medium tracking-tight">
                                    {item.title}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                                    {item.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FooterPage />
        </main>
    )
}
