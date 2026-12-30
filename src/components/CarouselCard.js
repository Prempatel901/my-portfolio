'use client'

import React, { useRef } from 'react'
import TextReveal from './TextReveal'
import gsap from '@/libs/gsap'
import useViewTransition from '@/hooks/useViewTransition'

const SCALE = 1.16

function getBaseSize() {
    if (typeof window === 'undefined') return { w: 400, h: 520 }
    if (window.innerWidth < 640) return { w: 250, h: 330 }
    if (window.innerWidth < 1024) return { w: 310, h: 410 }
    return { w: 400, h: 520 }
}

function CarouselCard({
    project,
    onHoverstart,
    onHoverEnd
}) {
    const cardRef = useRef(null)
    const numberRef = useRef(null)
    const titleRef = useRef(null)
    const imgRef = useRef(null)

    const { navigateTo } = useViewTransition()

    const onEnter = () => {
        if (window.innerWidth < 768) return
        onHoverstart?.()

        const { w, h } = getBaseSize()

        gsap.to(cardRef.current, {
            width: w * SCALE,
            height: h * SCALE,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: 'auto'
        })

        gsap.to(imgRef.current, {
            scale: 1.18,
            duration: 0.55,
            ease: 'power3.out',
            overwrite: 'auto'
        })

        numberRef.current?.play()
        titleRef.current?.play()
    }

    const onLeave = () => {
        if (window.innerWidth < 768) return
        onHoverEnd?.()

        const { w, h } = getBaseSize()

        gsap.to(cardRef.current, {
            width: w,
            height: h,
            duration: 0.3,
            ease: 'power3.out',
            overwrite: 'auto'
        })

        gsap.to(imgRef.current, {
            scale: 1,
            duration: 0.45,
            ease: 'power3.out',
            overwrite: 'auto'
        })

        numberRef.current?.reverse()
        titleRef.current?.reverse()
    }

    const handleClick = (e) => {
        if (!project?.slug) return
        navigateTo(`/project/${project.slug}`, e)
    }

    return (
        <div
            ref={cardRef}
            data-cursor="view"
            onClick={handleClick}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            style={{
                flexShrink: 0,
                overflow: 'visible',
                cursor: 'pointer'
            }}
            className="group relative w-[250px] h-[330px] sm:w-[310px] sm:h-[410px] lg:w-[400px] lg:h-[520px]"
        >
            <div
                style={{ bottom: 'calc(100% + 0.65rem)' }}
                className="titlePanel absolute left-0 pointer-events-none flex flex-col gap-1 md:gap-2"
            >
                <div className="md:hidden">
                    <h3 className="text-xs font-mono text-[var(--text-muted)]">{project.number}</h3>
                    <h3 className="text-sm font-medium text-[var(--text-primary)]">{project.title}</h3>
                </div>

                <div className="hidden md:flex md:flex-col md:gap-2">
                    <TextReveal ref={numberRef} trigger="manual" splitBy="chars">
                        <h3 className="text-base lg:text-xl font-mono text-[var(--text-muted)]">
                            {project.number}
                        </h3>
                    </TextReveal>

                    <TextReveal ref={titleRef} trigger="manual" splitBy="words">
                        <h3 className="text-lg lg:text-2xl font-medium text-[var(--text-primary)]">
                            {project.title}
                        </h3>
                    </TextReveal>
                </div>
            </div>

            <div className="imageDiv absolute inset-0 h-full w-full overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <img
                    ref={imgRef}
                    style={{
                        transformOrigin: 'center center',
                        userSelect: 'none',
                        willChange: 'transform'
                    }}
                    className="h-full w-full object-cover"
                    src={project.coverImage}
                    alt={project.title}
                    draggable={false}
                />

                {/* Subtle bottom gradient + category tag */}
                <div className="
                    absolute inset-x-0 bottom-0 p-4
                    bg-gradient-to-t from-black/65 via-black/20 to-transparent
                    flex items-center justify-between
                    text-white
                    opacity-90 md:opacity-0 md:group-hover:opacity-100
                    transition-opacity duration-300
                ">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em]">
                        {project.category}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.14em]">
                        {project.year} ↗
                    </span>
                </div>
            </div>
        </div>
    )
}

export default CarouselCard
