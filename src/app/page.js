'use client'
import InfiniteCarousal from "@/components/InfiniteCarousal";
import TextReveal from "@/components/TextReveal";
import { useRef } from "react";
import {projects} from '@/data/projects'

function Home() {
  const triggerRef = useRef(null)


  const handleHoverEnter = ()=>{
    triggerRef.current?.play()
  }

  const handlHoverLeave = ()=>{
    triggerRef.current?.reverse()
  }

  return (
    <main className="h-screen flex items-start pt-[5rem] w-full p-10">  
    <InfiniteCarousal projects={projects}/>
    </main>
  );
}

export default  Home