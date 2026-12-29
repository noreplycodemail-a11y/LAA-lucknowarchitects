import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import LogoMark from './LogoMark'

const TEAM_LEADERSHIP = [
  { label: 'Office Bearers', to: '/team/office-bearers' },
  { label: 'Executive Members', to: '/team/executive-members' },
  { label: 'Intellect Council', to: '/team/intellect-council' },
]

const TEAM_COMMITTEES = [
  { label: 'Academic Committee', to: '/team/academic-committee' },
  { label: 'Cultural & Exhibition', to: '/team/cultural-exhibition' },
  { label: 'Editorial, Publication & Graphics', to: '/team/editorial-publication-graphics' },
  { label: 'Govt. Interaction & Professional Practice', to: '/team/govt-interaction-professional-practice' },
  { label: 'Edu-Formation', to: '/team/edu-formation' },
  { label: 'Event Management', to: '/team/event-management' },
  { label: 'Legal', to: '/team/legal' },
  { label: 'LSR (LAA Social)', to: '/team/lsr' },
  { label: 'Sports', to: '/team/sports' },
  { label: 'Membership & Directory', to: '/team/membership-directory' },
  { label: 'Spouse', to: '/team/spouse' },
  { label: 'Hospitality & Welfare', to: '/team/hospitality-welfare' },
  { label: 'Protocol & Media', to: '/team/protocol-media' },
]

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  {
    label: 'Team LAA',
    to: '/team',
    mega: true,
    groups: [
      { title: 'Leadership', items: TEAM_LEADERSHIP },
      { title: 'Committees', items: TEAM_COMMITTEES },
    ],
  },
  { label: 'Events', to: '/events' },
  { label: 'Gallery & Awards', to: '/gallery' },
  {
    label: 'Join LAA',
    to: '/join',
    children: [
      { label: 'Architect Membership', to: '/join', desc: 'For practising architects & design professionals' },
      { label: 'Corporate Club', to: '/join/corporate-club', desc: 'For built-environment firms & brands' },
      { label: 'MITRA', to: '/join/mitra', desc: 'Allied professionals & partner network' },
    ],
  },
  { label: 'Resources', to: '/resources' },
  { label: 'Blog', to: '/blog' },
  {
    label: 'Contact',
    to: '/contact',
    alignEnd: true,
    children: [
      { label: 'Get in Touch / Write to Us', to: '/contact', desc: 'Secretariat inquiries & assistance' },
      { label: 'Grievances Redressal', to: '/contact/grievances', desc: 'Raise a concern with the association' },
      { label: 'Find a Job / Internship', to: '/contact/find-job', desc: 'Explore career opportunities in Lucknow' },
      { label: 'Offer a Job / Internship', to: '/contact/offer-job', desc: 'Post studio openings for LAA members' },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61570185317035',
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/lucknow_architects_association',
    icon: (
      <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/lucknow-architects-association-33523a342',
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/lucnowa',
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

const Header = () => {
  const location = useLocation()
  const routeKey = `${location.pathname}${location.hash}`
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const navRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey)
    setOpenDropdown(null)
    setMobileOpen(false)
    setMobileExpanded(null)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null)
        setMobileOpen(false)
      }
    }
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  return (
    <>
      {/* Top Utility Contact Bar — naturally scrolls away & hides as you scroll down */}
      <div className="hidden bg-[#0D0D0F] text-white/90 md:block">
        <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between gap-4 px-5 text-[12px] lg:px-10">
          <div className="flex min-w-0 items-center gap-4">
            <a
              href="https://maps.app.goo.gl/iz3JYCS4HHrw6PXq9"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-0 items-center gap-2 transition-colors hover:text-[#F3BE63]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E5A94C]" aria-hidden="true" />
              <span className="truncate font-medium">
                2/75A, Vibhuti Khand, Gomti Nagar, Lucknow-226010
              </span>
            </a>
            <span className="h-3.5 w-px shrink-0 bg-white/25" aria-hidden="true" />
            <a
              href="mailto:lucknowarchitects@gmail.com"
              className="inline-flex shrink-0 items-center gap-2 transition-colors hover:text-[#F3BE63]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#E5A94C]" aria-hidden="true" />
              <span className="font-medium">lucknowarchitects@gmail.com</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <a
              href="tel:+917007973079"
              className="inline-flex items-center gap-1.5 font-medium tabular-nums transition-colors hover:text-[#F3BE63]"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
              +91 70079 73079
            </a>
            <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
            <a
              href="tel:+918400112222"
              className="inline-flex items-center gap-1.5 font-medium tabular-nums transition-colors hover:text-[#F3BE63]"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5A94C]" aria-hidden="true" />
              +91 84001 12222
            </a>
            <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
            <ul className="flex items-center gap-3.5 pl-1" aria-label="Social links">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="inline-flex h-6 w-6 items-center justify-center text-white transition-colors hover:text-[#F3BE63]"
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar — stays sticky at top with Framer Motion scroll progress */}
      <header className="sticky top-0 z-50 w-full">
        <div
          className={`relative w-full border-b transition-all duration-300 ${
            scrolled
              ? 'border-[#E6DDD0] bg-white/95 shadow-[0_10px_30px_rgba(14,15,18,0.08)] backdrop-blur-md'
              : 'border-[#EAE6DF] bg-white'
          }`}
        >
          <div
            ref={navRef}
            className={`mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 transition-[height] duration-300 sm:px-5 lg:px-8 2xl:px-10 ${
              scrolled ? 'h-[64px] sm:h-[70px]' : 'h-[72px] sm:h-[80px]'
            }`}
          >
            {/* Logo + Vertical Hairline Divider */}
            <div className="flex shrink-0 items-center gap-4 2xl:gap-6">
              <Link
                to="/"
                className="shrink-0 rounded-sm py-1 transition-opacity hover:opacity-90"
                aria-label="Lucknow Architects Association — Home"
              >
                <LogoMark className={`!h-9 sm:!h-11 transition-transform duration-300 ${scrolled ? 'scale-95 origin-left' : 'scale-100'}`} />
              </Link>
              <span
                className="hidden h-9 w-px bg-[#E5E2DC] xl:block"
                aria-hidden="true"
              />
            </div>

            {/* Desktop Navigation */}
            <nav aria-label="Primary" className="hidden min-w-0 flex-1 items-center justify-center xl:flex">
              <ul className="flex items-center gap-0.5 2xl:gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const hasMenu = Boolean(item.children || item.mega)
                  const isActive = item.end
                    ? location.pathname === item.to
                    : location.pathname.startsWith(item.to)

                  if (hasMenu) {
                    const isOpen = openDropdown === item.label
                    return (
                      <li
                        key={item.label}
                        className="relative"
                        onMouseEnter={() => setOpenDropdown(item.label)}
                        onMouseLeave={() => setOpenDropdown(null)}
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget)) {
                            setOpenDropdown(null)
                          }
                        }}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`dropdown-${item.label.replace(/\s+/g, '-')}`}
                          onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                          className={`relative inline-flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[13px] transition-colors 2xl:px-3 2xl:text-[14px] ${
                            isActive
                              ? 'font-bold text-[#111216]'
                              : 'font-semibold text-[#2C2E35] hover:text-[#0E0F12]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[#7B7F8C] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#D49234]' : ''
                            }`}
                            aria-hidden="true"
                          />
                          {isActive && (
                            <motion.span
                              layoutId="laa-nav-indicator"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              className="absolute inset-x-2 bottom-0 h-[2.5px] bg-[#E5A94C] 2xl:inset-x-3"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        <AnimatePresence>
                          {isOpen && item.mega ? (
                            /* Team LAA 2-Group Architectural Mega Menu */
                            <motion.div
                              id={`dropdown-${item.label.replace(/\s+/g, '-')}`}
                              initial={{ opacity: 0, y: 10, scale: 0.985 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.985 }}
                              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className="absolute left-0 top-full pt-3"
                            >
                              <div className="w-[740px] overflow-hidden rounded-xl border border-[#E6DAC4] bg-white shadow-[0_28px_65px_rgba(14,15,18,0.16)]">
                                {/* Top Metallic Gold Accent Rule */}
                                <div
                                  aria-hidden="true"
                                  className="h-[3px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
                                />

                                <div className="grid grid-cols-12">
                                  {/* Left Column: Leadership (Warm Parchment Tint) */}
                                  <div className="col-span-4 border-r border-[#EAE1D0] bg-[#FAF7F2] p-6">
                                    <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B37927]">
                                      <span className="h-[1.5px] w-4 bg-[#D99B38]" aria-hidden="true" />
                                      Leadership
                                    </p>
                                    <ul className="mt-4 space-y-1">
                                      {TEAM_LEADERSHIP.map((sub) => (
                                        <li key={sub.label}>
                                          <Link
                                            to={sub.to}
                                            className="group flex items-center justify-between rounded-md px-3 py-2.5 text-[14px] font-semibold text-[#141416] transition-colors hover:bg-white hover:text-[#A8752A]"
                                          >
                                            <span>{sub.label}</span>
                                            <ArrowRight
                                              className="h-3.5 w-3.5 -translate-x-1 text-[#C8923E] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                                              aria-hidden="true"
                                            />
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Right Column: Committees (2 crisp sub-columns) */}
                                  <div className="col-span-8 p-6">
                                    <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B37927]">
                                      <span className="h-[1.5px] w-4 bg-[#D99B38]" aria-hidden="true" />
                                      Committees
                                    </p>
                                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-0.5">
                                      {TEAM_COMMITTEES.map((sub) => (
                                        <li key={sub.label}>
                                          <Link
                                            to={sub.to}
                                            className="group flex items-start justify-between gap-2 rounded-md px-2.5 py-2 text-[13.5px] font-medium leading-snug text-[#2C2E35] transition-colors hover:bg-[#FAF7F2] hover:font-semibold hover:text-[#A8752A]"
                                          >
                                            <span>{sub.label}</span>
                                            <ArrowUpRight
                                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8923E] opacity-0 transition-opacity group-hover:opacity-100"
                                              aria-hidden="true"
                                            />
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>

                                {/* Footer Strip Inside Mega Menu */}
                                <div className="flex items-center justify-between border-t border-[#EAE1D0] bg-[#121316] px-6 py-3 text-[12px]">
                                  <span className="text-white/65">
                                    Office bearers, executive body &amp; 13 active committees
                                  </span>
                                  <Link
                                    to="/team"
                                    className="group inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] text-[#F3BE63] hover:text-white"
                                  >
                                    View All Team
                                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                  </Link>
                                </div>
                              </div>
                            </motion.div>
                          ) : isOpen ? (
                            /* Standard Dropdown (Join LAA / Contact) */
                            <motion.div
                              id={`dropdown-${item.label.replace(/\s+/g, '-')}`}
                              initial={{ opacity: 0, y: 8, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.98 }}
                              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                              className={`absolute top-full pt-3 ${
                                item.alignEnd ? 'right-0' : 'left-0'
                              }`}
                            >
                              <div className="w-[290px] overflow-hidden rounded-xl border border-[#E6DAC4] bg-white shadow-[0_24px_55px_rgba(14,15,18,0.14)]">
                                <div
                                  aria-hidden="true"
                                  className="h-[2.5px] w-full bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
                                />
                                <ul className="p-2">
                                  {item.children.map((child) => (
                                    <li key={child.label}>
                                      <Link
                                        to={child.to}
                                        className="group block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FAF7F2]"
                                      >
                                        <span className="flex items-center justify-between gap-2 text-[13.5px] font-bold text-[#141416] group-hover:text-[#A8752A]">
                                          {child.label}
                                          <ArrowUpRight
                                            className="h-3.5 w-3.5 shrink-0 text-[#C8923E] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                            aria-hidden="true"
                                          />
                                        </span>
                                        <span className="mt-0.5 block text-[11.5px] text-[#6B6559]">
                                          {child.desc}
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </li>
                    )
                  }

                  return (
                    <li key={item.label} className="relative">
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive: active }) =>
                          `relative inline-flex items-center whitespace-nowrap px-2 py-2 text-[13px] transition-colors 2xl:px-3 2xl:text-[14px] ${
                            active
                              ? 'font-bold text-[#111216]'
                              : 'font-semibold text-[#2C2E35] hover:text-[#0E0F12]'
                          }`
                        }
                      >
                        {({ isActive: active }) => (
                          <>
                            <span>{item.label}</span>
                            {active && (
                              <motion.span
                                layoutId="laa-nav-indicator"
                                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                className="absolute inset-x-2 bottom-0 h-[2.5px] bg-[#E5A94C] 2xl:inset-x-3"
                                aria-hidden="true"
                              />
                            )}
                          </>
                        )}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* Right Slanted CTA Button + Mobile Trigger */}
            <div className="flex shrink-0 items-center gap-3 pr-2">
              {(() => {
                const isMemberActive =
                  location.pathname === '/join' ||
                  location.pathname === '/join/architect-membership'
                return (
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="ml-2 mr-1">
                    <Link
                      to="/join"
                      className="group relative hidden h-[44px] items-center justify-center px-6 sm:inline-flex 2xl:h-[46px] 2xl:px-7"
                    >
                      <span
                        className={`pointer-events-none absolute inset-0 -skew-x-[16deg] transition-colors duration-200 ${
                          isMemberActive ? 'bg-[#141416]' : 'bg-[#D99B38]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`pointer-events-none absolute inset-y-0 left-[5px] right-[5px] -skew-x-[16deg] transition-colors duration-200 ${
                          isMemberActive
                            ? 'bg-gradient-to-r from-[#E5A94C] to-[#F3BE63]'
                            : 'bg-[#222224] group-hover:bg-[#141416]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-bold tracking-[0.01em] 2xl:gap-2 2xl:text-[14px] ${
                          isMemberActive ? 'text-[#141416]' : 'text-white'
                        }`}
                      >
                        Become a Member
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                            isMemberActive ? 'text-[#141416]' : 'text-[#E5A94C]'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </motion.div>
                )
              })()}

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-site-menu"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-11 w-11 items-center justify-center border border-[#E6DDD0] bg-white text-[#111216] transition-colors hover:border-[#E5A94C] hover:text-[#B87D24] xl:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Gold Line */}
          <motion.div
            style={{ scaleX: progressScaleX }}
            className="pointer-events-none h-[2.5px] origin-left bg-gradient-to-r from-[#C8882A] via-[#E5A94C] to-[#F3BE63]"
            aria-hidden="true"
          />

          {/* Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-site-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-[#E6DDD0] bg-[#FAF8F4] xl:hidden"
              >
                <div className="max-h-[calc(100dvh-72px)] overflow-y-auto px-4 pb-6 pt-3 sm:px-5">
                  <nav aria-label="Mobile Primary">
                    <ul className="divide-y divide-[#E6DDD0]/80">
                      {NAV_ITEMS.map((item) => {
                        if (item.mega || item.children) {
                          const expanded = mobileExpanded === item.label
                          return (
                            <li key={item.label}>
                              <button
                                type="button"
                                aria-expanded={expanded}
                                onClick={() =>
                                  setMobileExpanded(expanded ? null : item.label)
                                }
                                className="flex w-full items-center justify-between py-3.5 text-left text-[15px] font-semibold text-[#111216]"
                              >
                                <span>{item.label}</span>
                                <ChevronDown
                                  className={`h-4 w-4 text-[#B87D24] transition-transform ${
                                    expanded ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                              <AnimatePresence>
                                {expanded && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="mb-3 space-y-3 overflow-hidden border-l-2 border-[#E5A94C] pl-4"
                                  >
                                    {item.mega ? (
                                      item.groups.map((grp) => (
                                        <div key={grp.title}>
                                          <p className="py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#B37927]">
                                            {grp.title}
                                          </p>
                                          <ul className="space-y-0.5">
                                            {grp.items.map((sub) => (
                                              <li key={sub.label}>
                                                <Link
                                                  to={sub.to}
                                                  className="block py-1.5 text-[13.5px] font-medium text-[#3A3E48] hover:text-[#B87D24]"
                                                >
                                                  {sub.label}
                                                </Link>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))
                                    ) : (
                                      <ul className="space-y-0.5">
                                        {item.children.map((child) => (
                                          <li key={child.label}>
                                            <Link
                                              to={child.to}
                                              className="block py-2 text-[14px] font-medium text-[#3A3E48] hover:text-[#B87D24]"
                                            >
                                              {child.label}
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </li>
                          )
                        }
                        return (
                          <li key={item.label}>
                            <NavLink
                              to={item.to}
                              end={item.end}
                              className={({ isActive }) =>
                                `flex items-center justify-between py-3.5 text-[15px] font-semibold ${
                                  isActive ? 'text-[#B87D24]' : 'text-[#111216]'
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <span>{item.label}</span>
                                  {isActive && (
                                    <span
                                      className="h-2 w-2 bg-[#E5A94C]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </>
                              )}
                            </NavLink>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>

                  <div className="mt-5 space-y-3 border-t border-[#E6DDD0] pt-5">
                    <Link
                      to="/join"
                      className="flex w-full items-center justify-center gap-2 bg-[#0E0F12] px-5 py-3.5 text-[14px] font-semibold text-white"
                    >
                      Become a Member
                      <ArrowUpRight className="h-4 w-4 text-[#E5A94C]" aria-hidden="true" />
                    </Link>
                    <div className="space-y-1.5 text-[12.5px] text-[#5A5E6A]">
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#B87D24]" aria-hidden="true" />
                        2/75A, Vibhuti Khand, Gomti Nagar, Lucknow-226010
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[#B87D24]" aria-hidden="true" />
                        +91 70079 73079 · +91 84001 12222
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}

export default Header
