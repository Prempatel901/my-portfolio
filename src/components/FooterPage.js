'use client'

import { useState } from 'react'

export default function FooterPage() {
  const [copied, setCopied] = useState(false)
  const email = 'premkumar33652@gmail.com'

  const handleCopy = async (e) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback to mailto if clipboard is blocked
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <footer className="relative min-h-[48vh] md:h-[52vh] w-full bg-[#f4f3ef] text-[#010101] border-t border-neutral-200 flex flex-col justify-between overflow-hidden px-5 sm:px-8 lg:px-[3rem] py-8 lg:py-[2.5rem]">
      {/* Subtle watermark ghost word */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-8 right-[-1rem] pr-10 pb-10 text-[clamp(6rem,18vw,15rem)] font-medium tracking-[-0.05em] leading-none text-[#010101]/[0.035]"
      >
        PREM
      </span>

      {/* Top Row */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <h2 className="text-[clamp(2.25rem,5.5vw,4.75rem)] font-medium leading-[0.96] tracking-[-0.035em]">
          Let&apos;s build
          <br />
          something.
        </h2>

        <div className="flex flex-col items-start md:items-end gap-4">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="group relative inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase tracking-[0.14em] pb-2"
            >
              <span>Get in touch</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
              <span className="absolute left-0 bottom-0 h-[1px] w-full bg-[#010101] origin-right transition-transform duration-300 group-hover:scale-x-0" />
              <span className="absolute left-0 bottom-0 h-[1px] w-full bg-[#010101] origin-left scale-x-0 transition-transform duration-300 delay-75 group-hover:scale-x-100" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 border border-neutral-300 hover:border-[#010101] transition-colors cursor-pointer"
            >
              {copied ? 'Copied' : 'Copy mail'}
            </button>
          </div>

          <div className="flex items-center gap-5 text-xs uppercase tracking-[0.14em] text-neutral-500">
            <a href="/" className="hover:text-[#010101] transition-colors">
              Work
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#010101] transition-colors"
            >
              IG
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#010101] transition-colors"
            >
              IN
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#010101] transition-colors cursor-pointer"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-neutral-500">
        <span >© {new Date().getFullYear()} PREM PATEL</span>
        <span>Built with intention</span>
      </div>
    </footer>
  )
}