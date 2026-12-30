'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function FooterPage() {
  const [copied, setCopied] = useState(false)
  const email = 'premkumar33652@gmail.com'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <footer className="
      relative min-h-[46vh] md:min-h-[50vh] w-full
      bg-[var(--bg-footer)] text-[var(--text-primary)]
      border-t border-[var(--border-subtle)]
      flex flex-col justify-between
      overflow-hidden
      px-5 sm:px-8 md:px-10 lg:px-12
      py-10 lg:py-12
      transition-colors duration-300
    ">
      {/* Subtle watermark ghost word */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none select-none
          absolute -bottom-4 sm:-bottom-8 right-[-0.5rem] sm:right-[-1rem]
          pr-4 sm:pr-10 pb-4 sm:pb-10
          text-[clamp(5rem,18vw,15rem)]
          font-medium tracking-[-0.05em] leading-none
          text-[var(--watermark)]
        "
      >
        PREM
      </span>

      {/* Top Row */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-8">
        <div>
          <span className="block text-[10px] font-mono tracking-[0.22em] text-[var(--text-muted)] uppercase mb-4">
            03 — CONTACT
          </span>
          <h2 className="text-[clamp(2.25rem,5.5vw,4.75rem)] font-medium leading-[0.96] tracking-[-0.035em]">
            Let&apos;s build
            <br />
            something<span className="text-[var(--text-muted)]">.</span>
          </h2>
        </div>

        <div className="flex flex-col items-start md:items-end gap-5">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="group relative inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase tracking-[0.14em] pb-2"
            >
              <span>Get in touch</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
              <span className="absolute left-0 bottom-0 h-[1px] w-full bg-[var(--text-primary)] origin-right transition-transform duration-300 group-hover:scale-x-0" />
              <span className="absolute left-0 bottom-0 h-[1px] w-full bg-[var(--text-primary)] origin-left scale-x-0 transition-transform duration-300 delay-75 group-hover:scale-x-100" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="
                text-[11px] font-mono uppercase tracking-[0.14em]
                px-3 py-1.5 rounded-full
                border border-[var(--border-subtle)]
                hover:border-[var(--border-strong)]
                bg-[var(--pill-bg)]
                transition-all duration-200 cursor-pointer
              "
            >
              {copied ? '✓ Copied' : 'Copy mail'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <Link href="/#projects" className="hover:text-[var(--text-primary)] transition-colors">
              Work
            </Link>
            <a
              href="https://github.com/Prempatel901"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/prem-patel-1700472a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              LinkedIn ↗
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="
        relative z-10 mt-12 pt-5
        border-t border-[var(--border-subtle)]
        flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3
        text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-muted)]
      ">
        <span>© {new Date().getFullYear()} PREM PATEL</span>
        <span>Built with intention</span>
      </div>
    </footer>
  )
}
