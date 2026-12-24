'use client'

import React, { useRef, useState } from 'react'
import TextReveal from './TextReveal'
import gsap, { ScrollTrigger, useGSAP } from '@/libs/gsap'
import FooterPage from './FooterPage'

function ProjectPage({ project }) {
    const containerRef = useRef(null)
    const imageRef = useRef(null)
    const progressRef = useRef(null)
    const [activeSlide, setActiveSlide] = useState(0)

    const totalGallery = project.gallery?.length || 0

    useGSAP(() => {
        const sections = gsap.utils.toArray('.stack-section')

        // 1. Hero Cover Reveal with subtle settle
        gsap.fromTo(
            imageRef.current,
            { clipPath: 'inset(100% 0 0 0)', scale: 1.25 },
            {
                clipPath: 'inset(0% 0 0 0)',
                scale: 1,
                duration: 1.5,
                ease: 'expo.out',
                delay: 0.7,
            }
        )

        // 2. Global Scroll Progress Line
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
                        { rotate: 18, yPercent: 8, transformOrigin: 'bottom left' },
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
                            { scale: 1.18 },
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

    return (
        <main ref={containerRef} className="relative w-full overflow-x-clip bg-[#010101] text-[#010101]">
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
            <section className="stack-section relative z-10 min-h-screen lg:h-screen w-full flex bg-white overflow-hidden">
                <div className="dim-overlay absolute inset-0 bg-black opacity-0 pointer-events-none z-20" />

                <div className="sectionContainer min-h-screen lg:h-full w-full flex flex-col lg:flex-row gap-8 lg:gap-0 pt-24 pb-12 px-5 sm:px-8 lg:pt-[6rem] lg:pb-[3.5rem] lg:px-[3rem] bg-white">
                    {/* Index Column */}
                    <div className="firstSegment w-full lg:w-[14%] lg:h-full flex flex-row lg:flex-col justify-between items-center lg:items-start border-b lg:border-b-0 border-neutral-200 pb-4 lg:pb-0">
                        <TextReveal>
                            <h3 className="text-xl sm:text-2xl lg:text-[2rem] font-mono tracking-tight">
                                {project.number}
                            </h3>
                        </TextReveal>
                        <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                            Case Study
                        </div>
                    </div>

                    {/* Cover Image Column */}
                    <div className="secondSegment w-full h-[55vh] sm:h-[65vh] lg:h-full lg:w-[32%] relative group">
                        <div className="imageDiv h-full w-full overflow-hidden bg-neutral-100">
                            <img
                                ref={imageRef}
                                style={{ clipPath: 'inset(100% 0 0 0)' }}
                                className="h-full w-full object-cover will-change-transform"
                                src={project.coverImage}
                                alt={project.title}
                            />
                        </div>
                    </div>

                    {/* Typography & Meta Column */}
                    <div className="thirdSegment w-full lg:h-full lg:w-[54%] lg:pl-[4rem] xl:pl-[7rem] flex flex-col justify-between">
                        {/* Top Metadata Strip */}
                        <div className="hidden lg:grid grid-cols-3 gap-4 border-b border-neutral-200 pb-5 text-xs uppercase tracking-widest">
                            <div>
                                <span className="block text-neutral-400 mb-1">Role</span>
                                <span>{project.subtitle}</span>
                            </div>
                            <div>
                                <span className="block text-neutral-400 mb-1">Year</span>
                                <span>{project.year}</span>
                            </div>
                            <div>
                                <span className="block text-neutral-400 mb-1">Index</span>
                                <span>{project.number} / {String(totalGallery).padStart(2, '0')} Shots</span>
                            </div>
                        </div>

                        {/* Bottom Title & Desc */}
                        <div className="flex flex-col justify-end mt-auto">
                            <div className="heading">
                                <TextReveal delay={0.8} splitBy="chars">
                                    <h1 className="text-[2.75rem] sm:text-[4rem] lg:text-[5.5rem] leading-[0.95] tracking-[-0.03em] font-medium">
                                        {project.title}
                                    </h1>
                                </TextReveal>
                            </div>

                            <div className="subHeading flex lg:hidden flex-wrap gap-x-6 gap-y-2 mt-3 text-neutral-600">
                                <span className="text-base sm:text-xl">{project.subtitle}</span>
                                <span className="text-base sm:text-xl text-neutral-400">{project.year}</span>
                            </div>

                            <div className="description w-full lg:w-[88%] xl:w-[75%] mt-6 lg:mt-8 text-balance">
                                <TextReveal delay={0.95} splitBy="lines">
                                    <p className="text-base sm:text-xl lg:text-[1.4rem] leading-[1.35] text-neutral-700">
                                        {project.description}
                                    </p>
                                </TextReveal>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* GALLERY STACK */}
            {project.gallery?.map((elem, idx) => (
                <section
                    key={idx}
                    style={{ zIndex: idx + 20 }}
                    className="stack-section relative h-[65vh] sm:h-[85vh] md:h-screen w-full overflow-hidden bg-transparent"
                >
                    <div
                        style={{ transformOrigin: 'bottom left' }}
                        className="sectionContainer relative h-full w-full overflow-hidden bg-neutral-900 will-change-transform"
                    >
                        <div className="dim-overlay absolute inset-0 bg-black opacity-0 pointer-events-none z-20" />
                        <img
                            className="parallax-img h-full w-full object-cover will-change-transform"
                            src={elem}
                            alt={`${project.title} gallery ${idx + 1}`}
                        />
                        {/* Subtle Corner Label */}
                        <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 z-10 mix-blend-difference text-white text-[11px] font-mono uppercase tracking-[0.2em]">
                            {project.title} — Fig. {String(idx + 1).padStart(2, '0')}
                        </div>
                    </div>
                </section>
            ))}

            {/* FOOTER */}
           <FooterPage/>
        </main>
    )
}

export default ProjectPage