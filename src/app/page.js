'use client'
import TextReveal from "@/components/TextReveal";
import { useRef } from "react";

function Home() {
  const triggerRef = useRef(null)


  const handleHoverEnter = ()=>{
    triggerRef.current?.play()
  }

  const handlHoverLeave = ()=>{
    triggerRef.current?.reverse()
  }

  return (
    <main className="min-h-[300vh] w-full p-10">
      <div onPointerEnter={handleHoverEnter} 
       onPointerLeave={handlHoverLeave} className="h-[8rem] w-[12rem] bg-red-400"></div>
      <TextReveal
      ref={triggerRef}
        className="text-[5rem]"
        splitBy="chars"
        trigger="manual"
      >
        Hello Everyone
      </TextReveal>
    </main>
  );
}

export default  Home