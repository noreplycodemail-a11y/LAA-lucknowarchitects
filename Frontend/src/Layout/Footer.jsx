import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone, Check } from 'lucide-react'
import LogoMark from './LogoMark'
import codecrafterLogo from '../assets/codecrafter-logo.webp'

const QUICK_LINKS = [
  { label: 'About LAA', to: '/about' },
  { label: 'Team & Office Bearers', to: '/team' },
  { label: 'Events & Calendar', to: '/events' },
  { label: 'Gallery & Awards', to: '/gallery' },
  { label: 'Resources & Bylaws', to: '/resources' },
  { label: 'Architectural Journal', to: '/blog' },
]

const COMMUNITY_LINKS = [
  { label: 'Become a Member', to: '/join' },
  { label: 'Membership Benefits', to: '/join' },
  { label: 'Member Directory', to: '/join/members-list' },
  { label: 'Lucknow Architecture Festival', to: '/events' },
  { label: 'Corporate Club & Partners', to: '/join/corporate-club' },
  { label: 'Contact Secretariat', to: '/contact' },
]

const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden bg-[#0E0F12] text-white">
      {/* Subtle Blueprint Top Grid Accent */}
      <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E5A94C] to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1380px] px-5 pb-10 pt-12 sm:pb-12 sm:pt-16 lg:px-8 lg:pt-20">
        {/* Top Row: Brand Statement + Newsletter */}
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Link to="/" aria-label="Lucknow Architects Association — Home">
              <LogoMark inverted />
            </Link>
            <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/70">
              Established in the late 1960s, the Lucknow Architects Association unites
              architects, urbanists, and educators shaping sustainable, culturally rooted
              architecture across Lucknow and Uttar Pradesh.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5A94C]">
              Architects Inspire Communities · 26.8606° N, 81.0029° E
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A94C]">
              Dispatch & Circulars
            </p>
            <h2 className="mt-2 text-[22px] font-bold tracking-tight text-white">
              Stay updated on LAA events, LAF & notices.
            </h2>
            {subscribed ? (
              <div
                role="status"
                className="mt-4 inline-flex items-center gap-2 border border-[#E5A94C]/40 bg-[#E5A94C]/10 px-4 py-3 text-[13.5px] text-[#F3BE63]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                Thank you for subscribing to the LAA architectural dispatch.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-12 flex-1 border border-white/15 bg-white/[0.04] px-4 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-[#E5A94C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-[#E5A94C] px-6 text-[13.5px] font-bold tracking-[0.02em] text-[#0E0F12] transition-colors hover:bg-[#F3BE63]"
                >
                  Subscribe
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A94C]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-white/70 transition-colors hover:text-[#F3BE63]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A94C]">
              Community
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-white/70 transition-colors hover:text-[#F3BE63]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A94C]">
              Secretariat Office
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14px] text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A94C]" aria-hidden="true" />
                <span>
                  2/75A, Vibhuti Khand, Gomti Nagar,
                  <br />
                  Lucknow – 226010, Uttar Pradesh, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A94C]" aria-hidden="true" />
                <span className="flex flex-col gap-1 tabular-nums">
                  <a href="tel:+917007973079" className="hover:text-[#F3BE63]">
                    +91 70079 73079
                  </a>
                  <a href="tel:+918400112222" className="hover:text-[#F3BE63]">
                    +91 84001 12222
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#E5A94C]" aria-hidden="true" />
                <a
                  href="mailto:lucknowarchitects@gmail.com"
                  className="hover:text-[#F3BE63]"
                >
                  lucknowarchitects@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A94C]">
              Office Hours
            </h3>
            <div className="mt-4 space-y-2 text-[13.5px] text-white/70">
              <p>
                <span className="block font-semibold text-white">Mon – Sat</span>
                10:00 AM – 6:00 PM
              </p>
              <p className="pt-1">
                <span className="block font-semibold text-white">Sunday</span>
                Closed (Event days open)
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar — Single Balanced 3-Column Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[12px] text-white/60 lg:flex-row">
          {/* Left: Copyright */}
          <p className="whitespace-nowrap text-center lg:text-left">
            © {new Date().getFullYear()} Lucknow Architects Association (LAA). All rights
            reserved.
          </p>

          {/* Middle: White CodeCrafter Logo Credit */}
          <a
            href="https://www.codecrafter.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap transition-opacity duration-200 hover:opacity-100"
          >
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/65 transition-colors group-hover:text-[#F3BE63]">
              Digitally Architected by
            </span>
            <img
              src={codecrafterLogo}
              alt="CodeCrafter Web Solutions"
              className="h-6 w-auto object-contain brightness-0 invert opacity-90 transition-all duration-200 group-hover:scale-[1.04] group-hover:opacity-100"
            />
          </a>

          {/* Right: Links & Est. */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 whitespace-nowrap lg:justify-end">
            <Link to="/resources" className="transition-colors hover:text-white">
              Constitution &amp; Bylaws
            </Link>
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <Link to="/contact" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <span className="text-[11px] font-medium text-[#E5A94C]/85">
              EST. 1968 · LUCKNOW
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
