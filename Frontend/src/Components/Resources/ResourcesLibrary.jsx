import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Clock,
  FileText,
  GraduationCap,
  Scale,
} from 'lucide-react'

const ACTS_BYLAWS_GROUPS = [
  {
    badge: 'UPPWD & Model Building Bye Laws',
    links: [
      {
        label: 'UPPWD — Building & Architecture',
        href: 'http://uppwd.gov.in/pages/en-topmenusecond/building---architecture/building---architecture',
        source: 'uppwd.gov.in',
        type: 'Portal',
      },
      {
        label: 'Awas UP — Building Bye Laws',
        href: 'https://awas.up.nic.in/bylaws.html',
        source: 'awas.up.nic.in',
        type: 'Bye Laws',
      },
      {
        label: 'Model Building Bye Laws (PDF)',
        href: 'https://mohua.gov.in/upload/uploadfiles/files/MBBL.pdf',
        source: 'mohua.gov.in',
        type: 'PDF',
      },
    ],
  },
  {
    badge: 'Schedule of Rates (UPPWD + CPWD)',
    links: [
      {
        label: 'CPWD Publications',
        href: 'https://cpwd.gov.in/Documents/cpwd_publication.aspx',
        source: 'cpwd.gov.in',
        type: 'Publications',
      },
      {
        label: 'UPPWD — Schedule of Rates',
        href: 'https://uppwd.gov.in/pages/en-leftmenu/schedule-of-rates',
        source: 'uppwd.gov.in',
        type: 'SOR',
      },
    ],
  },
]

const STUDENT_GROUPS = [
  {
    badge: 'Useful Links for Students',
    links: [
      {
        label: 'Archaeological Survey of India — Lucknow Circle',
        href: 'http://asilucknowcircle.nic.in/',
        source: 'asilucknowcircle.nic.in',
        type: 'Heritage',
      },
      {
        label: 'City Updates — Lucknow',
        href: 'https://lucknow.me/',
        source: 'lucknow.me',
        type: 'City Portal',
      },
      {
        label: 'Architectural Literature',
        href: null,
        source: 'Coming Soon',
        type: 'Soon',
        disabled: true,
      },
    ],
  },
]

const ResourceRow = ({ item }) => {
  if (item.disabled) {
    return (
      <li className="flex items-center justify-between gap-4 rounded-lg border border-dashed border-[#DFD4BF] bg-[#FAF8F4] px-4 py-4 opacity-70">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFD4BF] bg-white text-[#9A8F7C]">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <span className="block text-[14.5px] font-semibold text-[#6B6559]">
              {item.label}
            </span>
            <span className="mt-0.5 block text-[11.5px] font-medium text-[#9A8F7C]">
              Architectural archive arriving soon
            </span>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-[#EFE7D8] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C7D63]">
          Coming Soon
        </span>
      </li>
    )
  }

  return (
    <li>
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 rounded-lg border border-[#EAE1D0] bg-[#FAF7F2] px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D99B38] hover:bg-white hover:shadow-[0_12px_28px_rgba(20,18,14,0.07)]"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6DAC4] bg-white text-[#B37927] transition-colors group-hover:border-[#141416] group-hover:bg-[#141416] group-hover:text-[#F3BE63]">
            <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <span className="block text-[15px] font-bold leading-snug text-[#141416] transition-colors group-hover:text-[#A8752A]">
              {item.label}
            </span>
            <span className="mt-0.5 flex flex-wrap items-center gap-2 text-[11.5px] text-[#7A756B]">
              <span>{item.source}</span>
              <span className="h-1 w-1 rounded-full bg-[#D99B38]" aria-hidden="true" />
              <span className="font-semibold uppercase tracking-[0.1em] text-[#B37927]">
                {item.type}
              </span>
            </span>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFD4BF] bg-white text-[#141416] transition-all duration-200 group-hover:border-[#E5A94C] group-hover:bg-[#E5A94C] group-hover:text-[#141416]"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </a>
    </li>
  )
}

const ResourceCard = ({ icon: Icon, title, countLabel, groups, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-[0_22px_50px_rgba(20,18,14,0.07)] ${className}`}
    >
      {/* Top Metallic Gold Accent Bar */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
      />

      {/* Obsidian Card Header */}
      <div className="flex items-center justify-between gap-4 bg-[#121316] px-6 py-5 text-white sm:px-8">
        <div className="flex items-center gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5A94C]/40 bg-[#E5A94C]/12 text-[#F3BE63]">
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <h2 className="text-[20px] font-bold tracking-tight sm:text-[22px]">
            {title}
          </h2>
        </div>
        <span className="hidden rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F3BE63] sm:inline-flex">
          {countLabel}
        </span>
      </div>

      {/* Card Body Groups */}
      <div className="space-y-8 p-6 sm:p-8">
        {groups.map((grp) => (
          <div key={grp.badge}>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center bg-gradient-to-r from-[#F4C46A] to-[#DF9E3C] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#141416]">
                {grp.badge}
              </span>
              <span className="h-px flex-1 bg-[#EAE1D0]" aria-hidden="true" />
            </div>

            <ul className="mt-4 space-y-3">
              {grp.links.map((item) => (
                <ResourceRow key={item.label} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Subtle Bottom-Right Diagonal Amber Corner Wedge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-7 w-7 bg-gradient-to-tl from-[#B87D24] via-[#DFA243] to-[#F3BE63]"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />
    </motion.div>
  )
}

const ResourcesLibrary = () => {
  return (
    <section
      aria-label="Official architectural resources and links"
      className="relative overflow-hidden bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Blueprint Circle Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] text-[#C9A670]/22"
        viewBox="0 0 340 340"
        fill="none"
      >
        <circle cx="170" cy="170" r="110" stroke="currentColor" strokeWidth="1" />
        <circle cx="170" cy="170" r="160" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative mx-auto max-w-[1380px] px-5 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <ResourceCard
            icon={Scale}
            title="Acts / By Laws"
            countLabel="5 Official Links"
            groups={ACTS_BYLAWS_GROUPS}
            className="lg:col-span-7"
          />

          <ResourceCard
            icon={GraduationCap}
            title="Student Resources"
            countLabel="Useful Links"
            groups={STUDENT_GROUPS}
            className="lg:col-span-5"
            delay={0.1}
          />
        </div>

        <p className="mt-8 text-center text-[12.5px] text-[#7A756B]">
          All external resources open directly in a new tab on their respective official government and institutional portals.
        </p>
      </div>
    </section>
  )
}

export default ResourcesLibrary
