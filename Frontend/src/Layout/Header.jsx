import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion'
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  ArrowUpRight,
} from 'lucide-react'
import LogoMark from './LogoMark'

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  {
    label: 'Team LAA',
    to: '/team',
    children: [
      { label: 'Office Bearers', to: '/team#office-bearers', desc: 'President, Secretary & Executive Leads' },
      { label: 'Executive Members', to: '/team#executive', desc: 'Elected architectural practitioners' },
      { label: 'Intellect Council', to: '/team#council', desc: 'Senior guiding architects & mentors' },
      { label: 'Committees', to: '/team#committees', desc: '14 specialized working committees' },
    ],
  },
  { label: 'Events', to: '/events' },
  { label: 'Gallery & Awards', to: '/gallery' },
  {
    label: 'Join LAA',
    to: '/join',
    children: [
      { label: 'Become a Member', to: '/join', desc: 'Apply for LAA fellowship & access' },
      { label: 'Membership Benefits', to: '/join#benefits', desc: 'Networking, LAF priority & advocacy' },
      { label: 'Member Directory', to: '/join#directory', desc: 'Verified architects across Lucknow' },
    ],
  },
  { label: 'Resources', to: '/resources' },
  { label: 'Blog', to: '/blog' },
  {
    label: 'Contact',
    to: '/contact',
    children: [
      { label: 'Get in Touch', to: '/contact', desc: 'Secretariat inquiries & assistance' },
      { label: 'Office Location', to: '/contact#location', desc: '2/75A, Vibhuti Khand, Gomti Nagar' },
      { label: 'Partner With Us', to: '/contact#partner', desc: 'LAF & industry sponsorships' },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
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
    href: 'https://www.linkedin.com',
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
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
              href="https://maps.google.com/?q=2/75A+Vibhuti+Khand+Gomti+Nagar+Lucknow+226010"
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

      {/* Main Navigation Bar — stays sticky at top with subtle Framer Motion scroll progress */}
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
                  const isChildActive = item.children?.some(
                    (c) => location.pathname === c.to.split('#')[0]
                  )
                  const isActive =
                    item.end
                      ? location.pathname === item.to
                      : location.pathname.startsWith(item.to) || isChildActive

                  if (item.children) {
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
                          {isOpen && (
                            <motion.div
                              id={`dropdown-${item.label.replace(/\s+/g, '-')}`}
                              initial={{ opacity: 0, y: 8, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.98 }}
                              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                              className="absolute left-0 top-full pt-3"
                            >
                              <ul className="w-[270px] border border-[#E6DDD0] bg-white p-2 shadow-[0_20px_50px_rgba(14,15,18,0.12)]">
                                {item.children.map((child) => (
                                  <li key={child.label}>
                                    <Link
                                      to={child.to}
                                      className="group block px-3.5 py-2.5 transition-colors hover:bg-[#FAF8F4]"
                                    >
                                      <span className="flex items-center justify-between text-[13px] font-semibold text-[#111216] group-hover:text-[#B87D24]">
                                        {child.label}
                                        <ArrowUpRight
                                          className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                          aria-hidden="true"
                                        />
                                      </span>
                                      <span className="mt-0.5 block text-[11.5px] text-[#6A6E7A]">
                                        {child.desc}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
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
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="ml-2 mr-1">
                <Link
                  to="/join"
                  className="group relative hidden h-[44px] items-center justify-center px-6 sm:inline-flex 2xl:h-[46px] 2xl:px-7"
                >
                  <span
                    className="pointer-events-none absolute inset-0 -skew-x-[16deg] bg-[#D99B38]"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute inset-y-0 left-[5px] right-[5px] -skew-x-[16deg] bg-[#222224] transition-colors duration-200 group-hover:bg-[#141416]"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-bold tracking-[0.01em] text-white 2xl:gap-2 2xl:text-[14px]">
                    Become a Member
                    <ArrowUpRight
                      className="h-4 w-4 text-[#E5A94C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </motion.div>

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
                        if (item.children) {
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
                                  <motion.ul
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="mb-3 space-y-1 overflow-hidden border-l-2 border-[#E5A94C] pl-4"
                                  >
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
                                  </motion.ul>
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
