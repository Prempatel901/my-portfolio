'use client'

import React, { useRef, useState } from 'react'
import gsap, { useGSAP } from '@/libs/gsap'
import TextReveal from './TextReveal'

const categories = [
    {
        id: '01',
        name: 'Frontend',
        subtitle: 'INTERFACE & EXPERIENCE',
        description: 'Creating modern, responsive and interactive digital experiences with clean interfaces and thoughtful interactions.',
        skills: [
            ['HTML5', 'ADVANCED'],
            ['CSS3 / SCSS', 'ADVANCED'],
            ['JavaScript', 'ADVANCED'],
            ['React.js', 'ADVANCED'],
            ['Next.js', 'INTERMEDIATE'],
            ['Tailwind CSS', 'ADVANCED'],
            ['GSAP', 'INTERMEDIATE'],
            ['Framer Motion', 'INTERMEDIATE'],
        ]
    },
    {
        id: '02',
        name: 'Backend',
        subtitle: 'LOGIC & ARCHITECTURE',
        description: 'Building reliable server-side applications, APIs and scalable application architecture.',
        skills: [
            ['Node.js', 'ADVANCED'],
            ['Express.js', 'ADVANCED'],
            ['REST APIs', 'ADVANCED'],
            ['JWT', 'ADVANCED'],
            ['Authentication', 'ADVANCED'],
            ['Socket.io', 'INTERMEDIATE'],
        ]
    },
    {
        id: '03',
        name: 'Database',
        subtitle: 'DATA & STORAGE',
        description: 'Managing structured data and designing efficient database systems for modern applications.',
        skills: [
            ['MongoDB', 'ADVANCED'],
            ['Mongoose', 'ADVANCED'],
            ['PostgreSQL', 'INTERMEDIATE'],
            ['Redis', 'LEARNING'],
        ]
    },
    {
        id: '04',
        name: 'Tools & Workflow',
        subtitle: 'DEVELOPMENT ECOSYSTEM',
        description: 'Working with modern development tools, version control and deployment workflows.',
        skills: [
            ['Git', 'ADVANCED'],
            ['GitHub', 'ADVANCED'],
            ['Postman', 'ADVANCED'],
            ['VS Code', 'ADVANCED'],
            ['Vercel', 'INTERMEDIATE'],
            ['Docker', 'LEARNING'],
        ]
    },
    {
        id: '05',
        name: 'Languages',
        subtitle: 'PROGRAMMING LANGUAGES',
        description: 'Writing efficient, structured and maintainable code using programming languages to solve problems, build applications and develop logical solutions.',
        skills: [
            ['C', 'ADVANCED'],
            ['C++', 'ADVANCED'],
            ['JavaScript', 'ADVANCED'],
            ['Python', 'LEARNING'],
            ['TypeScript', 'LEARNING'],
        ]
    }
]

const levelWidth = {
    ADVANCED: 'w-full',
    INTERMEDIATE: 'w-2/3',
    LEARNING: 'w-1/3',
}

export default function Skills() {
    const [active, setActive] = useState(0)

    const mainRef = useRef(null)
    const contentRef = useRef(null)
    const heroImgRef = useRef(null)
    const animationRef = useRef(null)

    const current = categories[active]

    useGSAP(() => {
        gsap.from('.reveal-item', {
            y: 35,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out'
        })

        if (heroImgRef.current) {
            gsap.to(heroImgRef.current, {
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroImgRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                }
            })
        }

        gsap.from('.skills-header-reveal', {
            y: 28,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#skills',
                start: 'top 80%',
                once: true,
            }
        })
    }, { scope: mainRef })

    const changeCategory = (index) => {
        if (index === active || animationRef.current) return

        animationRef.current = true

        gsap.to(contentRef.current, {
            opacity: 0,
            y: 12,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => {
                setActive(index)

                requestAnimationFrame(() => {
                    const rows = contentRef.current?.querySelectorAll('.skill-row')
                    gsap.fromTo(
                        contentRef.current,
                        { opacity: 0, y: 12 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.38,
                            ease: 'power3.out',
                            onComplete: () => {
                                animationRef.current = false
                            }
                        }
                    )
                    if (rows?.length) {
                        gsap.fromTo(
                            rows,
                            { opacity: 0, x: -10 },
                            {
                                opacity: 1,
                                x: 0,
                                duration: 0.35,
                                stagger: 0.035,
                                ease: 'power3.out',
                            }
                        )
                    }
                })
            }
        })
    }

    return (
        <div
            ref={mainRef}
            className="
                relative isolate
                w-full max-w-full min-w-0
                overflow-x-clip
                bg-[var(--bg-primary)]
                text-[var(--text-primary)]
                transition-colors duration-300
            "
        >
            {/* HERO */}
            <section className="
                w-full
                px-5 sm:px-8 md:px-10 lg:px-12
                pt-8 md:pt-12
                pb-14 md:pb-20
            ">
                <div className="
                    grid
                    grid-cols-1
                    md:grid-cols-[56px_minmax(0,0.9fr)_minmax(0,1.25fr)]
                    lg:grid-cols-[70px_minmax(0,0.9fr)_minmax(0,1.2fr)]
                    gap-7 md:gap-8 lg:gap-12
                ">
                    {/* INDEX */}
                    <div className="
                        reveal-item
                        flex md:flex-col
                        justify-between
                        items-center md:items-start
                    ">
                        <span className="text-xs font-mono tracking-[0.2em] text-[var(--text-muted)]">
                            00
                        </span>

                        <span className="
                            text-[9px] tracking-[0.2em]
                            text-[var(--text-muted)]
                            md:hidden
                        ">
                            PORTFOLIO / 2026
                        </span>
                    </div>

                    {/* IMAGE */}
                    <div className="
                        reveal-item
                        relative
                        min-w-0
                        w-full
                        h-[340px]
                        sm:h-[440px]
                        md:h-[540px]
                        lg:h-[640px]
                        overflow-hidden
                        bg-[var(--bg-secondary)]
                        border border-[var(--border-subtle)]
                    ">
                        {/* Image fallback background */}
                        <div className="
                            absolute inset-0
                            bg-gradient-to-br
                            from-[#b9bcb9]
                            via-[#858b89]
                            to-[#262b2b]
                        ">
                            <div className="
                                absolute inset-x-[15%]
                                top-[12%] bottom-0
                                border-x border-white/20
                                bg-gradient-to-b
                                from-white/10 to-black/30
                            "/>
                            <div className="
                                absolute left-[28%] right-[28%]
                                top-[25%] bottom-0
                                border-x border-white/20
                                bg-black/10
                            "/>
                            <div className="
                                absolute inset-x-0 bottom-0
                                h-1/3
                                bg-gradient-to-t
                                from-black/50 to-transparent
                            "/>
                        </div>

                        <img
                            ref={heroImgRef}
                            src="https://images3.alphacoders.com/131/thumb-1920-1310203.png"
                            alt="Architecture"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none'
                            }}
                            className="
                                absolute inset-0
                                w-full h-[112%] -top-[6%]
                                object-cover
                                transition-transform
                                duration-1000
                                hover:scale-105
                                will-change-transform
                            "
                        />

                        <div className="
                            absolute bottom-0 inset-x-0
                            p-5
                            bg-gradient-to-t from-black/60 via-black/20 to-transparent
                            flex items-center justify-between
                            text-white
                        ">
                            <span className="text-[10px] font-mono tracking-[0.2em]">
                                FULL STACK DEVELOPMENT
                            </span>
                            <span className="text-[10px] font-mono tracking-[0.16em] opacity-75">
                                IN / 2026
                            </span>
                        </div>
                    </div>

                    {/* HERO CONTENT */}
                    <div className="
                        reveal-item
                        min-w-0
                        flex flex-col
                        justify-between
                        gap-8
                    ">
                        {/* METADATA */}
                        <div className="
                            grid grid-cols-3
                            gap-2 md:gap-4
                            border-b border-[var(--border-subtle)]
                            pb-5
                        ">
                            {[
                                ['ROLE', 'FULL STACK DEV'],
                                ['FOCUS', 'WEB & SYSTEMS'],
                                ['INDEX', '01 / 04']
                            ].map(([label, value]) => (
                                <div key={label} className="min-w-0">
                                    <span className="
                                        block text-[9px]
                                        tracking-[0.15em]
                                        text-[var(--text-muted)]
                                    ">
                                        {label}
                                    </span>

                                    <span className="
                                        block mt-2
                                        text-[9px] md:text-[10px]
                                        tracking-[0.12em]
                                        font-mono
                                        break-words
                                    ">
                                        {value}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* TITLE */}
                        <div className="my-auto py-2">
                            <span className="
                                text-[9px]
                                tracking-[0.25em]
                                text-[var(--text-muted)]
                            ">
                                DESIGNING & DEVELOPING
                            </span>

                            <TextReveal splitBy="words">
                                <h1 className="
                                    mt-5
                                    text-[clamp(2.75rem,6.2vw,6.25rem)]
                                    leading-[0.95]
                                    tracking-[-0.065em]
                                    font-medium
                                    break-words
                                ">
                                    Full Stack
                                    <br />
                                    Developer<span className="text-[var(--text-muted)]">.</span>
                                </h1>
                            </TextReveal>

                            <TextReveal splitBy="words">
                                <p className="
                                    mt-6 md:mt-8
                                    max-w-[440px]
                                    text-sm sm:text-base md:text-lg
                                    leading-relaxed
                                    text-[var(--text-secondary)]
                                ">
                                    Building scalable full-stack web apps with React,
                                    Node.js, and modern backend engineering.
                                </p>
                            </TextReveal>
                        </div>

                        <div className="flex flex-wrap gap-6 sm:gap-8 text-xs font-medium uppercase tracking-widest text-[var(--text-primary)]">
                            <a
                                href="https://github.com/Prempatel901"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-transparent hover:border-[var(--text-primary)] pb-1 transition-all"
                            >
                                GitHub ↗
                            </a>
                            <a
                                href="https://www.linkedin.com/in/prem-patel-1700472a2/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-transparent hover:border-[var(--text-primary)] pb-1 transition-all"
                            >
                                LinkedIn ↗
                            </a>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-transparent hover:border-[var(--text-primary)] pb-1 transition-all"
                            >
                                Resume ↗
                            </a>
                        </div>

                        {/* BOTTOM */}
                        <div className="
                            flex items-center
                            justify-between
                            border-t border-[var(--border-subtle)]
                            pt-5
                        ">
                            <span className="
                                text-[9px]
                                tracking-[0.2em]
                                text-[var(--text-muted)]
                            ">
                                SCROLL TO EXPLORE
                            </span>

                            <span className="text-lg animate-bounce">↓</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* TECHNICAL SKILLS */}
            <section
                id="skills"
                className="
                    px-5 sm:px-8 md:px-10 lg:px-12
                    py-14 md:py-20
                    border-t border-[var(--border-subtle)]
                "
            >
                <div className="
                    skills-header-reveal
                    flex flex-col md:flex-row
                    justify-between md:items-end
                    gap-5 mb-12 md:mb-16
                ">
                    <div>
                        <span className="
                            text-[10px]
                            tracking-[0.2em]
                            text-[var(--text-muted)]
                        ">
                            01 — EXPERTISE
                        </span>

                        <h2 className="
                            mt-4
                            text-3xl sm:text-4xl md:text-6xl
                            tracking-[-0.05em]
                            font-medium
                        ">
                            Technical Skills
                        </h2>
                    </div>

                    <span className="
                        text-[10px]
                        tracking-[0.2em]
                        text-[var(--text-muted)]
                    ">
                        MY TECH STACK / 2026
                    </span>
                </div>

                <div className="
                    grid grid-cols-1
                    md:grid-cols-12
                    gap-10 md:gap-8
                ">
                    {/* CATEGORY LIST */}
                    <div className="md:col-span-4">
                        {categories.map((category, index) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => changeCategory(index)}
                                className={`
                                    w-full
                                    flex items-center
                                    justify-between
                                    text-left
                                    py-5 md:py-6 px-2 -mx-2 rounded-sm
                                    border-t border-[var(--border-subtle)]
                                    transition-all duration-300
                                    cursor-pointer
                                    ${active === index
                                        ? 'text-[var(--text-primary)] bg-[var(--surface-hover)]'
                                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)]/50'
                                    }
                                `}
                            >
                                <div className="flex items-center gap-5">
                                    <span className="text-xs font-mono">
                                        {category.id}
                                    </span>

                                    <span className="
                                        text-lg sm:text-xl md:text-2xl
                                        tracking-tight
                                    ">
                                        {category.name}
                                    </span>
                                </div>

                                <span className={`
                                    text-lg md:text-xl
                                    transition-transform
                                    duration-300
                                    ${active === index ? 'translate-x-0.5 -translate-y-0.5' : ''}
                                `}>
                                    {active === index ? '↗' : '→'}
                                </span>
                            </button>
                        ))}

                        <div className="
                            border-t border-[var(--border-subtle)]
                            pt-5 mt-2
                            text-[9px]
                            tracking-[0.2em]
                            text-[var(--text-muted)]
                        ">
                            SELECT A CATEGORY TO EXPLORE
                        </div>
                    </div>

                    {/* SKILL DETAILS */}
                    <div
                        ref={contentRef}
                        className="
                            md:col-span-7
                            md:col-start-6
                            min-w-0
                        "
                    >
                        <div className="
                            flex justify-between
                            items-center
                            mb-6 md:mb-8
                        ">
                            <span className="
                                text-[10px]
                                tracking-[0.2em]
                                text-[var(--text-muted)]
                            ">
                                {current.subtitle}
                            </span>

                            <span className="
                                text-xs font-mono
                                text-[var(--text-muted)]
                            ">
                                {current.skills.length} SKILLS
                            </span>
                        </div>

                        <h3 className="
                            text-2xl sm:text-3xl md:text-5xl
                            tracking-[-0.04em]
                            font-medium
                        ">
                            {current.name}
                        </h3>

                        <p className="
                            mt-4 mb-10
                            max-w-lg
                            text-sm md:text-base
                            leading-relaxed
                            text-[var(--text-secondary)]
                        ">
                            {current.description}
                        </p>

                        <div className="border-t border-[var(--border-subtle)]">
                            {current.skills.map(([name, level], index) => (
                                <div
                                    key={name}
                                    className="
                                        skill-row
                                        group
                                        flex items-center
                                        justify-between
                                        gap-3
                                        py-4 sm:py-5
                                        border-b border-[var(--border-subtle)]
                                    "
                                >
                                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                                        <span className="
                                            text-[10px]
                                            text-[var(--text-muted)]
                                            font-mono
                                        ">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>

                                        <span className="
                                            text-base sm:text-lg md:text-xl
                                            tracking-tight
                                            transition-transform
                                            duration-300
                                            group-hover:translate-x-2
                                            truncate
                                        ">
                                            {name}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 shrink-0">
                                        <div className="hidden sm:block w-16 h-[2px] bg-[var(--border-subtle)] overflow-hidden rounded-full">
                                            <div className={`h-full bg-[var(--text-primary)] opacity-60 group-hover:opacity-100 transition-opacity ${levelWidth[level] || 'w-1/2'}`} />
                                        </div>
                                        <span className="
                                            text-[9px] md:text-[10px]
                                            tracking-[0.12em]
                                            text-[var(--text-muted)]
                                            px-2 py-0.5 rounded-full
                                            bg-[var(--pill-bg)]
                                        ">
                                            {level}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
