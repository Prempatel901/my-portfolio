'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import TextReveal from './TextReveal'
import gsap, { ScrollTrigger, useGSAP } from '@/libs/gsap'
import FooterPage from './FooterPage'

function ProjectPage({ project }) {
    const containerRef = useRef(null)
    const imageRef = useRef(null)
    const progressRef = useRef(null)
    const [activeSlide, setActiveSlide] = useState(0)

    const totalGallery = project?.gallery?.length || 0

    useGSAP(() => {
        if (!project) return
        const sections = gsap.utils.toArray('.stack-section')

        // 1. Hero Cover Reveal with subtle settle
        if (imageRef.current) {
            gsap.fromTo(
                imageRef.current,
                { clipPath: 'inset(100% 0 0 0)', scale: 1.25 },
                {
                    clipPath: 'inset(0% 0 0 0)',
                    scale: 1,
                    duration: 1.4,
                    ease: 'expo.out',
                    delay: 0.45,
                }
            )
        }

        // 2. Global Scroll Progress Line
        if (progressRef.current) {
            gsap.to(progressRef.current, {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.2,
                },
            })
        }

        const mm = gsap.matchMedia()

        mm.add('(min-width: 768px)', () => {
            sections.forEach((section, idx) => {
                const container = section.querySelector('.sectionContainer')
                const img = section.querySelector('.parallax-img')
                const dimOverlay = section.querySelector('.dim-overlay')

                // Active slide counter update
                ScrollTrigger.create({
                    trigger: section,
                    start: 'top 55%',
                    end: 'bottom 55%',
                    onEnter: () => setActiveSlide(idx),
                    onEnterBack: () => setActiveSlide(idx),
                })

                // Incoming card rotation + inner image parallax zoom
                if (idx > 0 && container) {
                    gsap.fromTo(
                        container,
                        { rotate: 14, yPercent: 8, transformOrigin: 'bottom left' },
                        {
                            rotate: 0,
                            yPercent: 0,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: section,
                                start: 'top bottom',
                                end: 'top 15%',
                                scrub: true,
                            },
                        }
                    )

                    if (img) {
                        gsap.fromTo(
                            img,
                            { scale: 1.06 },
                            {
                                scale: 1,
                                ease: 'none',
                                scrollTrigger: {
                                    trigger: section,
                                    start: 'top bottom',
                                    end: 'bottom top',
                                    scrub: true,
                                },
                            }
                        )
                    }
                }

                // Pin current section & subtly dim/scale it as the next one slides over
                if (idx < sections.length - 1) {
                    ScrollTrigger.create({
                        trigger: section,
                        start: 'bottom bottom',
                        end: 'bottom top',
                        pin: true,
                        pinSpacing: false,
                    })

                    const nextSection = sections[idx + 1]
                    if (container && nextSection) {
                        gsap.to(container, {
                            scale: 0.92,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: nextSection,
                                start: 'top bottom',
                                end: 'top 15%',
                                scrub: true,
                            },
                        })
                    }

                    if (dimOverlay && nextSection) {
                        gsap.to(dimOverlay, {
                            opacity: 0.45,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: nextSection,
                                start: 'top bottom',
                                end: 'top 15%',
                                scrub: true,
                            },
                        })
                    }
                }
            })
        })

        return () => mm.revert()
    }, { scope: containerRef })

    if (!project) {
        return (
            <main className="min-h-screen w-full flex flex-col items-center justify-center bg-[var(--bg-primary)] text-[var(--text-primary)] px-6">
                <h1 className="text-3xl font-medium mb-4">Project not found</h1>
                <Link
                    href="/#projects"
                    className="text-xs font-mono uppercase tracking-[0.18em] border-b border-[var(--text-primary)] pb-1"
                >
                    ← Back to Projects
                </Link>
            </main>
        )
    }

    return (
        <main
            ref={containerRef}
            className="relative w-full overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300"
        >
            {/* Floating Minimal Scroll Progress & Counter */}
            <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-4 mix-blend-difference text-white pointer-events-none">
                <span className="text-[11px] font-mono tracking-widest">
                    {activeSlide === 0 ? '00' : String(activeSlide).padStart(2, '0')}
                </span>
                <div className="w-[1px] h-24 bg-white/30 relative overflow-hidden">
                    <div
                        ref={progressRef}
                        style={{ transformOrigin: 'top', transform: 'scaleY(0)' }}
                        className="absolute inset-0 bg-white w-full h-full"
                    />
                </div>
                <span className="text-[11px] font-mono tracking-widest opacity-60">
                    {String(totalGallery).padStart(2, '0')}
                </span>
            </div>

            {/* HERO SECTION */}
            <section className="stack-section relative z-10 min-h-screen lg:h-screen w-full flex bg-[var(--bg-primary)] overflow-hidden">
                <div className="dim-overlay absolute inset-0 bg-black opacity-0 pointer-events-none z-20" />

                <div className="sectionContainer min-h-screen lg:h-full w-full flex flex-col lg:flex-row gap-8 lg:gap-0 pt-24 pb-12 px-5 sm:px-8 lg:pt-[6.5rem] lg:pb-[3.5rem] lg:px-[3rem] bg-[var(--bg-primary)]">
                    {/* Index Column */}
                    <div className="firstSegment w-full lg:w-[14%] lg:h-full flex flex-row lg:flex-col justify-between items-center lg:items-start border-b lg:border-b-0 border-[var(--border-subtle)] pb-4 lg:pb-0">
                        <TextReveal>
                            <h3 className="text-xl sm:text-2xl lg:text-[2rem] font-mono tracking-tight">
                                {project.number}
                            </h3>
                        </TextReveal>

                        <Link
                            href="/#projects"
                            className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        >
                            ← Projects
                        </Link>
                    </div>

                    {/* Cover Image Column */}
                    <div className="secondSegment w-full lg:w-[40%] lg:h-full relative group flex items-center justify-center">
                        <div className="imageDiv relative w-full aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center p-3 sm:p-5">
                            <img
                                ref={imageRef}
                                style={{ clipPath: 'inset(100% 0 0 0)' }}
                                className="max-h-full max-w-full w-full h-full object-contain will-change-transform"
                                src={project.coverImage}
                                alt={project.title}
                            />
                        </div>
                    </div>

                    {/* Typography & Meta Column */}
                    <div className="thirdSegment w-full lg:h-full lg:w-[46%] lg:pl-[3rem] xl:pl-[5rem] flex flex-col justify-between gap-8">
                        {/* Top Metadata Strip */}
                        <div className="hidden lg:grid grid-cols-3 gap-4 border-b border-[var(--border-subtle)] pb-5 text-xs uppercase tracking-widest">
                            <div>
                                <span className="block text-[var(--text-muted)] mb-1">Role</span>
                                <span>{project.subtitle}</span>
                            </div>
                            <div>
                                <span className="block text-[var(--text-muted)] mb-1">Year</span>
                                <span>{project.year}</span>
                            </div>
                            <div>
                                <span className="block text-[var(--text-muted)] mb-1">Index</span>
                                <span>{project.number} / {String(totalGallery).padStart(2, '0')} Shots</span>
                            </div>
                        </div>

                        {/* Bottom Title & Desc */}
                        <div className="flex flex-col justify-end mt-auto">
                            <div className="heading">
                                <TextReveal delay={0.5} splitBy="chars">
                                    <h1 className="text-[2.5rem] sm:text-[3.75rem] lg:text-[5rem] leading-[0.95] tracking-[-0.03em] font-medium">
                                        {project.title}
                                    </h1>
                                </TextReveal>
                            </div>

                            <div className="subHeading flex lg:hidden flex-wrap gap-x-6 gap-y-2 mt-3 text-[var(--text-secondary)]">
                                <span className="text-sm sm:text-lg">{project.subtitle}</span>
                                <span className="text-sm sm:text-lg text-[var(--text-muted)]">{project.year}</span>
                            </div>

                            <div className="description w-full lg:w-[88%] xl:w-[78%] mt-5 lg:mt-7 text-balance">
                                <TextReveal delay={0.65} splitBy="lines">
                                    <p className="text-base sm:text-lg lg:text-[1.3rem] leading-[1.4] text-[var(--text-secondary)]">
                                        {project.description}
                                    </p>
                                </TextReveal>
                            </div>

                            {project.tags?.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-[10px] font-mono uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[var(--pill-bg)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {(project.liveUrl || project.codeUrl) && (
                                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-7">
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                                                group inline-flex items-center gap-2.5
                                                px-5 py-2.5 rounded-full
                                                bg-[var(--text-primary)] text-[var(--bg-primary)]
                                                text-[11px] font-mono uppercase tracking-[0.16em]
                                                hover:opacity-85 transition-all duration-300
                                            "
                                        >
                                            <span>Live Project</span>
                                            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                ↗
                                            </span>
                                        </a>
                                    )}

                                    {project.codeUrl && (
                                        <a
                                            href={project.codeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                                                group inline-flex items-center gap-2.5
                                                px-5 py-2.5 rounded-full
                                                border border-[var(--border-strong)]
                                                bg-[var(--pill-bg)] text-[var(--text-primary)]
                                                hover:bg-[var(--surface-hover)]
                                                text-[11px] font-mono uppercase tracking-[0.16em]
                                                transition-all duration-300
                                            "
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="w-3.5 h-3.5"
                                                aria-hidden="true"
                                            >
                                                <polyline points="16 18 22 12 16 6" />
                                                <polyline points="8 6 2 12 8 18" />
                                            </svg>
                                            <span>Project Code</span>
                                            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                ↗
                                            </span>
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* GALLERY STACK */}
            {project.gallery?.map((elem, idx) => (
                <section
                    key={idx}
                    style={{ zIndex: idx + 20 }}
                    className="stack-section relative min-h-[45vh] sm:min-h-[65vh] md:h-screen w-full overflow-hidden bg-transparent"
                >
                    <div
                        style={{ transformOrigin: 'bottom left' }}
                        className="sectionContainer relative h-full w-full overflow-hidden bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-center px-4 sm:px-8 md:px-14 lg:px-20 py-12 sm:py-16 will-change-transform"
                    >
                        <div className="dim-overlay absolute inset-0 bg-black opacity-0 pointer-events-none z-20" />
                        <div className="relative w-full max-w-6xl max-h-full flex items-center justify-center overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] shadow-2xl">
                            <img
                                className="parallax-img w-full h-auto max-h-[65vh] sm:max-h-[75vh] md:max-h-[82vh] object-contain will-change-transform"
                                src={elem}
                                alt={`${project.title} gallery ${idx + 1}`}
                            />
                        </div>
                        {/* Subtle Corner Label */}
                        <div className="absolute bottom-4 left-5 sm:bottom-7 sm:left-8 z-10 text-[var(--text-muted)] text-[11px] font-mono uppercase tracking-[0.2em]">
                            {project.title} — Fig. {String(idx + 1).padStart(2, '0')}
                        </div>
                    </div>
                </section>
            ))}

            {/* FOOTER */}
            <FooterPage />
        </main>
    )
}

export default ProjectPage
