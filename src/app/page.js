'use client';

import FooterPage from '@/components/FooterPage';
import InfiniteCarousal from '@/components/InfiniteCarousal';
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
      bg-[var(--bg-primary)]
      text-[var(--text-primary)]
    ">
      {/* HERO & SKILLS */}
      <section className="w-full pt-[68px] md:pt-[76px]">
        <Skills />
      </section>

      {/* PROJECTS CAROUSEL */}
      <section id="projects" className="w-full">
        <InfiniteCarousal projects={projects} />
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="w-full">
        <FooterPage />
      </section>
    </main>
  );
}

export default Home;
