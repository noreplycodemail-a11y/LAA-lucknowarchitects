import { useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import codeCrafterLogo from '../assets/codecrafter-logo.webp'

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isAuthed = localStorage.getItem('laa_admin_auth') === 'true'

  if (!isAuthed) {
    return <Navigate to="/login" replace />
  }

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev)
    } else {
      setCollapsed((prev) => !prev)
    }
  }

  return (
    <div className="flex min-h-dvh bg-[#F6F2EB] text-[#141416]">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onToggleSidebar={handleToggleSidebar} />

        <main className="flex-1 px-4 py-5 pb-16 sm:px-6 lg:px-7 lg:py-6 lg:pb-16">
          <div className="mx-auto max-w-[1440px]">
            <Outlet />
          </div>
        </main>

        {/* Fixed Minimal Bottom Footer Bar */}
        <footer
          className={`fixed bottom-0 right-0 z-20 flex h-[42px] items-center justify-between gap-4 border-t border-[#E4D8C1] bg-white/95 px-4 text-[11.5px] text-[#6B6559] backdrop-blur-md transition-[left] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] left-0 sm:px-6 ${
            collapsed ? 'lg:left-[70px]' : 'lg:left-[244px]'
          }`}
        >
          <p className="truncate">
            © {new Date().getFullYear()} Lucknow Architects Association
          </p>

          <a
            href="https://www.codecrafter.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#57544E] transition-colors hover:text-[#A8752A]"
          >
            <span className="hidden sm:inline">Digitally Architected by</span>
            <img
              src={codeCrafterLogo}
              alt="CodeCrafter Web Solutions"
              className="h-4 w-auto object-contain brightness-0 opacity-85 transition-opacity hover:opacity-100"
            />
          </a>
        </footer>
      </div>
    </div>
  )
}

export default AdminLayout
