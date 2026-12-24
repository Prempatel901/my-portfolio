
'use client'

import React, { useRef, useState, useLayoutEffect } from 'react'
import gsap from 'gsap'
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

export default function Skills() {
    const [active, setActive] = useState(0)

    const mainRef = useRef(null)
    const contentRef = useRef(null)
    const animationRef = useRef(null)

    const current = categories[active]

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.reveal-item', {
                y: 35,
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: 'power3.out'
            })
        }, mainRef)

        return () => ctx.revert()
    }, [])

    const changeCategory = (index) => {
        if (index === active || animationRef.current) return

        animationRef.current = true

        gsap.to(contentRef.current, {
            opacity: 0,
            y: 15,
            duration: 0.2,
            onComplete: () => {
                setActive(index)

                gsap.fromTo(
                    contentRef.current,
                    { opacity: 0, y: 15 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: 'power3.out',
                        onComplete: () => {
                            animationRef.current = false
                        }
                    }
                )
            }
        })
    }

    return (
        <main
            ref={mainRef}
            className="
                relative isolate
                w-full max-w-full min-w-0
                overflow-x-clip
                bg-[#F1F1EF]
                text-[#111]
            "
        >

            {/* HERO */}
            <section className="
                w-full
                px-5 md:px-10 lg:px-12
                pt-10 md:pt-14
                pb-15
            ">

                <div className="
                    grid
                    grid-cols-1
                    md:grid-cols-[70px_minmax(0,0.9fr)_minmax(0,1.2fr)]
                    gap-7 md:gap-8 lg:gap-12
                ">

                    {/* INDEX */}
                    <div className="
                        reveal-item
                        flex md:block
                        justify-between
                        items-center md:items-start
                    ">
                        {/* <span className="
                            text-3xl md:text-4xl
                            font-light font-mono
                        ">
                            04
                        </span> */}

                        <span className="
                            text-[9px] tracking-[0.2em]
                            text-black/40
                            md:hidden
                        ">
                            SKILLS / EXPERTISE
                        </span>
                    </div>


                    {/* IMAGE */}
                    <div className="
                        reveal-item
                        relative
                        min-w-0
                        w-full
                        h-[400px]
                        sm:h-[500px]
                        md:h-[580px]
                        lg:h-[660px]
                        overflow-hidden
                        bg-[#D3D3D0]
                    ">

                        {/* Image fallback background */}
                        <div className="
                            absolute inset-0
                            bg-gradient-to-br
                            from-[#b9bcb9]
                            via-[#858b89]
                            to-[#353b3b]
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
                                from-black/40 to-transparent
                            "/>
                        </div>

                        <img
                            src="https://images3.alphacoders.com/131/thumb-1920-1310203.png"
                            alt="Architecture"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none'
                            }}
                            className="
                                absolute inset-0
                                w-full h-full
                                object-cover
                                transition-transform
                                duration-1000
                                hover:scale-105
                            "
                        />

                        <div className="
                            absolute bottom-5 left-5
                            text-white
                            text-[10px]
                            tracking-[0.2em]
                        ">
                            FULL STACK DEVELOPMENT
                        </div>


                    </div>


                    {/* HERO CONTENT */}
                    <div className="
                        reveal-item
                        min-w-0
                        flex flex-col
                        justify-between
                    ">

                        {/* METADATA */}
                        <div className="
                            grid grid-cols-3
                            gap-2 md:gap-4
                            border-b border-black/10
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
                                        text-black/40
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
                        <div className="
                            mt-14 md:mt-10
                            mb-10
                        ">

                            <span className="
                                text-[9px]
                                tracking-[0.25em]
                                text-black/40
                            ">
                                DESIGNING & DEVELOPING
                            </span>

                            <TextReveal splitBy="words">
                                <h1 className="
                                mt-6
                                text-[clamp(3rem,6.5vw,6.5rem)]
                                leading-[0.95]
                                tracking-[-0.065em]
                                font-medium
                                break-words
                            ">
                                    Full Stack
                                    <br />
                                    Developer<span className="text-black/30">.</span>
                                </h1>
                            </TextReveal>
                            <TextReveal splitBy='words'>
                                <p className="
                                mt-8
                                max-w-[430px]
                                text-base md:text-lg
                                leading-relaxed
                                text-black/55
                            ">
                                    Building scalable full-stack web apps with React,
                                    Node.js, and modern backend engineering.
                                </p>
                            </TextReveal>
                        </div>

                        <div className="flex gap-8 text-xs font-medium uppercase tracking-widest text-[#111]">
                            <a
                                href="https://github.com/Prempatel901"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-transparent hover:border-[#111] pb-1 transition-all"
                            >
                                GitHub ↗
                            </a>
                            <a
                                href="https://www.linkedin.com/in/prem-patel-1700472a2/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-transparent hover:border-[#111] pb-1 transition-all"
                            >
                                LinkedIn ↗
                            </a>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-transparent hover:border-[#111] pb-1 transition-all"
                            >
                                Resume ↗
                            </a>
                        </div>

                        {/* BOTTOM */}
                        <div className="
                            flex items-center
                            justify-between
                            border-t border-black/10
                            pt-5
                        ">
                            <span className="
                                text-[9px]
                                tracking-[0.2em]
                                text-black/40
                            ">
                                SCROLL TO EXPLORE
                            </span>

                            <span className="text-xl">↓</span>
                        </div>

                    </div>

                </div>

            </section>


            {/* TECHNICAL SKILLS */}
            <section id='skills' className="
                px-5 md:px-10 lg:px-12
                py-10 md:py-15
                border-t border-black/10
            ">

                <div className="
                    flex flex-col md:flex-row
                    justify-between md:items-end
                    gap-5 mb-16
                ">

                    <div>
                        <span className="
                            text-[10px]
                            tracking-[0.2em]
                            text-black/40
                        ">
                            01 — EXPERTISE
                        </span>

                        <h2 className="
                            mt-5
                            text-4xl md:text-6xl
                            tracking-[-0.06em]
                            font-medium
                        ">
                            Technical Skills
                        </h2>
                    </div>

                    <span className="
                        text-[10px]
                        tracking-[0.2em]
                        text-black/40
                    ">
                        MY TECH STACK / 2026
                    </span>

                </div>


                <div className="
                    grid grid-cols-1
                    md:grid-cols-12
                    gap-12 md:gap-8
                ">

                    {/* CATEGORY LIST */}
                    <div className="md:col-span-4">

                        {categories.map((category, index) => (

                            <button
                                key={category.id}
                                onClick={() => changeCategory(index)}
                                className={`
                                    w-full
                                    flex items-center
                                    justify-between
                                    text-left
                                    py-6
                                    border-t border-black/15
                                    transition-colors
                                    ${active === index
                                        ? 'text-black'
                                        : 'text-black/35 hover:text-black'
                                    }
                                `}
                            >

                                <div className="flex items-center gap-6">

                                    <span className="text-xs font-mono">
                                        {category.id}
                                    </span>

                                    <span className="
                                        text-xl md:text-2xl
                                        tracking-tight
                                    ">
                                        {category.name}
                                    </span>

                                </div>

                                <span className="
                                    text-xl
                                    transition-transform
                                    duration-300
                                ">
                                    {active === index ? '↗' : '→'}
                                </span>

                            </button>

                        ))}

                        <div className="
                            border-t border-black/15
                            pt-5 mt-2
                            text-[9px]
                            tracking-[0.2em]
                            text-black/40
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
                            mb-8
                        ">
                            <span className="
                                text-[10px]
                                tracking-[0.2em]
                                text-black/40
                            ">
                                {current.subtitle}
                            </span>

                            <span className="
                                text-xs font-mono
                                text-black/40
                            ">
                                {current.skills.length} SKILLS
                            </span>
                        </div>


                        <h3 className="
                            text-3xl md:text-5xl
                            tracking-[-0.05em]
                            font-medium
                        ">
                            {current.name}
                        </h3>

                        <p className="
                            mt-5 mb-12
                            max-w-lg
                            text-sm md:text-base
                            leading-relaxed
                            text-black/50
                        ">
                            {current.description}
                        </p>


                        <div className="
                            border-t border-black/15
                        ">

                            {current.skills.map(([name, level], index) => (

                                <div
                                    key={name}
                                    className="
                                        group
                                        flex items-center
                                        justify-between
                                        gap-3
                                        py-5
                                        border-b border-black/15
                                    "
                                >

                                    <div className="
                                        flex items-center gap-5
                                        min-w-0
                                    ">
                                        <span className="
                                            text-[10px]
                                            text-black/30
                                            font-mono
                                        ">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>

                                        <span className="
                                            text-lg md:text-xl
                                            tracking-tight
                                            transition-transform
                                            duration-300
                                            group-hover:translate-x-2
                                        ">
                                            {name}
                                        </span>
                                    </div>

                                    <span className="
                                        shrink-0
                                        text-[9px] md:text-[10px]
                                        tracking-[0.12em]
                                        text-black/40
                                    ">
                                        {level}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

        </main>
    )
}
