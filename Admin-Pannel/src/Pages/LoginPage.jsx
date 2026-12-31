import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import LogoMark from '../Layout/LogoMark'
import { showLoginSuccess, toastError, toastSuccess } from '../utils/alerts'

const LoginPage = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@lucknowarchitects.com')
  const [password, setPassword] = useState('admin123')
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      toastError('Please enter both email and password.')
      return
    }
    localStorage.setItem('laa_admin_auth', 'true')
    await showLoginSuccess()
    navigate('/dashboard')
    toastSuccess('Logged in as LAA Secretariat')
  }

  return (
    <div
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-10"
      style={{
        background:
          'linear-gradient(135deg, #0D0E12 0%, #1C160F 28%, #3B2811 55%, #1A1612 80%, #0B0C0F 100%)',
      }}
    >
      {/* Rich Layered Warm Gold & Amber Gradient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#E5A94C]/28 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-[520px] w-[520px] rounded-full bg-[#D99B38]/24 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3BE63]/14 blur-[95px]"
      />

      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-55"
      />

      {/* Delicate Concentric Compass Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 text-[#F3BE63]/[0.08]"
      >
        <circle cx="300" cy="300" r="220" stroke="currentColor" strokeWidth="1" />
        <circle cx="300" cy="300" r="285" stroke="currentColor" strokeWidth="0.7" strokeDasharray="6 8" />
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#F3BE63]/25 bg-white shadow-[0_36px_90px_rgba(0,0,0,0.5)]"
      >
        <div
          aria-hidden="true"
          className="h-[3.5px] w-full bg-gradient-to-r from-[#C8882A] via-[#F4CA74] to-[#B87D24]"
        />

        <div className="p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <LogoMark className="h-12" />
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E4D8C1] bg-[#FAF7F2] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#A8752A]">
              Admin Portal
            </span>
            <h1 className="mt-3 text-[24px] font-bold tracking-[-0.02em] text-[#141416]">
              Welcome Back
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6B6559]">
              Sign in to manage Lucknow Architects Association.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[12.5px] font-bold text-[#141416]"
              >
                Email Address
              </label>
              <div className="relative flex items-center rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white">
                <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#B37927]" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@lucknowarchitects.com"
                  className="w-full bg-transparent py-3 pl-10 pr-4 text-[14px] text-[#141416] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="mb-1.5 block text-[12.5px] font-bold text-[#141416]"
              >
                Password
              </label>
              <div className="relative flex items-center rounded-xl border border-[#DDD3C1] bg-[#FAF8F4] transition-colors focus-within:border-[#C8923E] focus-within:bg-white">
                <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#B37927]" />
                <input
                  id="admin-pass"
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent py-3 pl-10 pr-11 text-[14px] text-[#141416] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 text-[#7A7469] hover:text-[#141416]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="group relative mt-2 inline-flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#141416] text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0E0F12]"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="h-4 w-4 text-[#E5A94C] transition-transform group-hover:translate-x-1" />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-4 w-4 bg-[#E5A94C]"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

export default LoginPage
