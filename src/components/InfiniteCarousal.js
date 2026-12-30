'use client'

import { useEffect, useRef, useState } from "react"
import CarouselCard from "./CarouselCard"
import gsap from "@/libs/gsap"

const DURATION = 28

function InfiniteCarousal({ projects = [] }) {
    const trackRef = useRef(null)
    const tweenRef = useRef(null)
    const [paused, setPaused] = useState(false)

    useEffect(() => {
        const track = trackRef.current
        if (!projects.length || !track) return

        const setupMarquee = () => {
            const halfWidth = track.scrollWidth / 2
            if (!halfWidth) return

            const progress = tweenRef.current ? tweenRef.current.progress() : 0
            tweenRef.current?.kill()

            gsap.set(track, { x: 0 })
            tweenRef.current = gsap.to(track, {
                x: -halfWidth,
                ease: "none",
                duration: DURATION,
                repeat: -1,
            })

            if (progress > 0) {
                tweenRef.current.progress(progress)
            }
            if (paused) {
                tweenRef.current.timeScale(0)
            }
        }

        setupMarquee()

        const ro = new ResizeObserver(() => {
            setupMarquee()
        })
        ro.observe(track)

        return () => {
            ro.disconnect()
            tweenRef.current?.kill()
            tweenRef.current = null
        }
    }, [projects, paused])

    const handleHoverStart = () => {
        if (!tweenRef.current) return
        gsap.to(tweenRef.current, {
            timeScale: 0,
            duration: 0.55,
            ease: "power2.out",
            overwrite: "auto",
        })
    }

    const handleHoverEnd = () => {
        if (!tweenRef.current || paused) return
        gsap.to(tweenRef.current, {
            timeScale: 1,
            duration: 0.75,
            ease: "power2.out",
            overwrite: "auto",
        })
    }

    const togglePause = () => {
        const next = !paused
        setPaused(next)
        if (tweenRef.current) {
            gsap.to(tweenRef.current, {
                timeScale: next ? 0 : 1,
                duration: 0.5,
                ease: "power2.out",
            })
        }
    }

    if (!projects.length) return null

    const doubled = [...projects, ...projects]

    return (
        <div className="overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] pb-14 md:pb-20 transition-colors duration-300">
            <div className="pb-10 md:pb-16 pt-10 md:pt-14 px-5 sm:px-8 md:px-10 lg:px-12 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <span className="text-[10px] tracking-[0.2em] text-[var(--text-muted)]">
                        02 — SELECTED WORK
                    </span>

                    <h2 className="mt-4 text-3xl sm:text-4xl md:text-6xl tracking-[-0.05em] font-medium">
                        Projects
                    </h2>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-mono tracking-[0.18em] text-[var(--text-muted)]">
                        {String(projects.length).padStart(2, '0')} CASE STUDIES
                    </span>

                    <button
                        type="button"
                        onClick={togglePause}
                        className="
                            text-[10px] font-mono tracking-[0.16em] uppercase
                            px-3 py-1.5 rounded-full
                            border border-[var(--border-subtle)]
                            hover:border-[var(--border-strong)]
                            bg-[var(--pill-bg)]
                            transition-colors cursor-pointer
                        "
                    >
                        {paused ? '▶ Play' : '❚❚ Pause'}
                    </button>
                </div>
            </div>

            <div className="pt-14 sm:pt-16 pb-6">
                <div
                    ref={trackRef}
                    style={{ width: "max-content" }}
                    className="
                        track flex items-center
                        gap-4 sm:gap-5 lg:gap-6
                        h-[380px] sm:h-[480px] lg:h-[620px]
                    "
                >
                    {doubled.map((project, i) => (
                        <CarouselCard
                            key={`${project.number}-${i}`}
                            project={project}
                            onHoverstart={handleHoverStart}
                            onHoverEnd={handleHoverEnd}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default InfiniteCarousal
