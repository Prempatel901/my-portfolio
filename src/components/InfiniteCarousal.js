
import { useEffect, useRef } from "react"
import CarouselCard from "./CarouselCard"
import gsap from "gsap"

const CARD_W = 400
const CARD_H = 520
const CARD_GAP = 20

const SCALE = 1.35
const DURATION = 25
const TRACK_H = CARD_H * SCALE

function InfiniteCarousal({ projects = [] }) {
    const trackRef = useRef(null)
    const tweenRef = useRef(null)

    useEffect(() => {
        if (!projects.length || !trackRef.current) return

        const singleWidth = projects.length * (CARD_W + CARD_GAP)

        gsap.set(trackRef.current, { x: 0 })

        tweenRef.current = gsap.to(trackRef.current, {
            x: -singleWidth,
            ease: "none",
            duration: DURATION,
            repeat: -1
        })

        return () => {
            tweenRef.current?.kill()
            tweenRef.current = null
        }
    }, [projects])

    if (!projects.length) return null

    const doubled = [...projects, ...projects]

    return (
        <div
            style={{
                padding: `${TRACK_H} px 0 24px`
            }}
            className="overflow-hidden"
        >
            <div className="pb-[5rem] pt-5 px-5 md:px-10 lg:px-12 border-t border-black/15">
                <span className="
                            text-[10px]
                            tracking-[0.2em]
                            text-black/40
                        ">
                    02 — EXPERTISE
                </span>

                <h1 className="
                            mt-5
                            text-4xl md:text-6xl
                            tracking-[-0.06em]
                            font-medium
                        ">
                    Projects
                </h1>
            </div>
            <div
                ref={trackRef}
                style={{
                    gap: `${CARD_GAP}px`,
                    width: "max-content",
                    height: TRACK_H
                }}
                className="track flex items-center"
            >
                {doubled.map((project, i) => (
                    <CarouselCard
                        key={`${project.number}-${i}`}
                        project={project}
                        onHoverstart={() => tweenRef.current?.pause()}
                        onHoverEnd={() => tweenRef.current?.play()}
                    />
                ))}
            </div>
        </div>
    )
}

export default InfiniteCarousal
