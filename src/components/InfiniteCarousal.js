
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
                padding: `${TRACK_H * 0.2}px 0 24px`
            }}
            className="overflow-hidden"
        >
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
