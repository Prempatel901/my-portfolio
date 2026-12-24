'use client'

import React, { useRef } from 'react'
import TextReveal from './TextReveal'
import gsap from 'gsap'
import useViewTransition from '@/hooks/useViewTransition'

const SCALE = 1.20

function getBaseSize() {
    if (typeof window === 'undefined') return { w: 400, h: 520 }
    if (window.innerWidth < 640) return { w: 260, h: 340 }
    if (window.innerWidth < 1024) return { w: 320, h: 420 }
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
            duration: 0.35,
            ease: 'power3.out',
            overwrite: 'auto'
        })

        gsap.to(imgRef.current, {
            scale: 1.4,
            duration: 0.47,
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
            duration: 0.25,
            ease: 'power3.out',
            overwrite: 'auto'
        })

        gsap.to(imgRef.current, {
            scale: 1,
            duration: 0.42,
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
            onClick={handleClick}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            style={{
                flexShrink: 0,
                overflow: 'visible',
                cursor: 'pointer'
            }}
            className="relative w-[260px] h-[340px] sm:w-[320px] sm:h-[420px] lg:w-[400px] lg:h-[520px]"
        >
            <div
                style={{ bottom: 'calc(100% + 0.75rem)' }}
                className="titlePanel absolute left-0 pointer-events-none flex flex-col gap-1 md:gap-[1rem]"
            >
                <div className="md:hidden">
                    <h3 className="text-sm text-neutral-500">{project.number}</h3>
                    <h3 className="text-base font-medium text-[#010101]">{project.title}</h3>
                </div>

                <div className="hidden md:flex md:flex-col md:gap-[1rem]">
                    <TextReveal ref={numberRef} trigger="manual" splitBy="chars">
                        <h3 className="text-xl lg:text-[1.5rem] text-[#010101]">
                            {project.number}
                        </h3>
                    </TextReveal>

                    <TextReveal ref={titleRef} trigger="manual" splitBy="words">
                        <h3 className="text-xl lg:text-[1.5rem] text-[#010101]">
                            {project.title}
                        </h3>
                    </TextReveal>
                </div>
            </div>

            <div className="imageDiv absolute inset-0 h-full w-full overflow-hidden">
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
            </div>
        </div>
    )
}

export default CarouselCard