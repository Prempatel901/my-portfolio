
'use client';

import FooterPage from '@/components/FooterPage';
import InfiniteCarousal from '@/components/InfiniteCarousal';
import Navbar from '@/components/Navbar';
import Skills from '@/components/SkillPage';

import { projects } from '@/data/projects';

function Home() {
  return (
    <main className="
      relative
      min-h-screen
      w-full
      overflow-x-clip
      flex flex-col
    ">

      <Navbar />

      {/* FIRST SECTION */}
      <section className="w-full pt-[2rem]">
        <Skills />
      </section>

      {/* SECOND SECTION */}
      <section id='projects' className="w-full">
        <InfiniteCarousal projects={projects} />
      </section>
      <section id='contact'>
        <FooterPage/>
      </section>

    </main>
  );
}

export default Home;
