import { NavLink, useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  FileCheck2,
  Image,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  Trophy,
  Users,
  UserSquare2,
  X,
} from 'lucide-react'
import LogoMark from './LogoMark'
import { confirmLogout, toastInfo } from '../utils/alerts'

export const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Community',
    items: [
      { label: 'Team LAA', to: '/team', icon: UserSquare2 },
      { label: 'Members Directory', to: '/members', icon: Users },
      { label: 'Membership Requests', to: '/applications', icon: FileCheck2, badge: '3' },
      { label: 'Corporate & MITRA', to: '/partners', icon: Building2 },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Events & LAF', to: '/events', icon: CalendarDays },
      { label: 'Competitions', to: '/competitions', icon: Trophy },
      { label: 'Gallery & Awards', to: '/gallery', icon: Image },
      { label: 'Blogs & Articles', to: '/blogs', icon: BookOpen },
    ],
  },
  {
    label: 'Inbox',
    items: [
      { label: 'Contact Inquiries', to: '/inquiries', icon: MessageSquare, badge: '2' },
      { label: 'Grievances', to: '/grievances', icon: AlertCircle },
      { label: 'Jobs & Internships', to: '/jobs', icon: Briefcase },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
]

const SidebarContent = ({ collapsed, onCloseMobile, onLogout }) => (
  <div className="flex h-full flex-col bg-[#0E0F12] text-white">
    {/* Thin Top Gold Accent */}
    <div
      aria-hidden="true"
      className="h-[2.5px] w-full shrink-0 bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24]"
    />

    {/* Brand Header */}
    <div
      className={`flex h-[58px] shrink-0 items-center border-b border-white/10 ${
        collapsed ? 'justify-center px-2' : 'justify-between px-4'
      }`}
    >
      {collapsed ? (
        <img
          src="/favicon.png"
          alt="LAA"
          className="h-7 w-7 object-contain"
        />
      ) : (
        <div className="flex min-w-0 items-center gap-2.5">
          <LogoMark inverted className="h-8" />
        </div>
      )}

      {onCloseMobile && (
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>

    {/* Navigation (clean hidden scrollbar) */}
    <nav className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {NAV_GROUPS.map((grp) => (
        <div key={grp.label}>
          {!collapsed && (
            <p className="mb-1.5 px-3 text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
              {grp.label}
            </p>
          )}
          <ul className="space-y-0.5">
            {grp.items.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    title={collapsed ? item.label : undefined}
                    onClick={() => onCloseMobile && onCloseMobile()}
                    className={({ isActive }) =>
                      `group relative flex items-center rounded-lg transition-all duration-150 ${
                        collapsed
                          ? 'justify-center px-2 py-2.5'
                          : 'justify-between gap-2.5 px-3 py-2 text-[13px]'
                      } font-medium ${
                        isActive
                          ? 'bg-gradient-to-r from-[#E5A94C] to-[#F3BE63] font-bold text-[#141416] shadow-[0_6px_16px_rgba(229,169,76,0.2)]'
                          : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon
                            className={`h-[17px] w-[17px] shrink-0 ${
                              isActive
                                ? 'text-[#141416]'
                                : 'text-[#E5A94C]/80 group-hover:text-[#F3BE63]'
                            }`}
                            aria-hidden="true"
                          />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </span>
                        {!collapsed && item.badge && (
                          <span
                            className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums ${
                              isActive
                                ? 'bg-[#141416]/15 text-[#141416]'
                                : 'bg-[#E5A94C]/18 text-[#F3BE63]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {collapsed && item.badge && (
                          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#F3BE63]" />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>

    {/* Bottom Sign Out */}
    <div className="shrink-0 border-t border-white/10 p-2.5">
      <button
        type="button"
        onClick={onLogout}
        title={collapsed ? 'Sign Out' : undefined}
        className={`flex w-full items-center rounded-lg py-2 text-[13px] font-semibold text-white/68 transition-colors hover:bg-rose-500/12 hover:text-rose-300 ${
          collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
        }`}
      >
        <LogOut className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
        {!collapsed && <span>Sign Out</span>}
      </button>
    </div>
  </div>
)

const Sidebar = ({ collapsed, mobileOpen, setMobileOpen }) => {
  const navigate = useNavigate()

  const handleLogout = async () => {
    const confirmed = await confirmLogout()
    if (!confirmed) return
    localStorage.removeItem('laa_admin_auth')
    if (setMobileOpen) setMobileOpen(false)
    navigate('/login')
    toastInfo('Signed out successfully')
  }

  return (
    <>
      {/* Desktop Collapsible Sticky Sidebar */}
      <aside
        className={`sticky top-0 hidden h-dvh shrink-0 border-r border-[#242320] transition-[width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
          collapsed ? 'w-[70px]' : 'w-[244px]'
        }`}
      >
        <SidebarContent collapsed={collapsed} onLogout={handleLogout} />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-50 bg-[#0E0F12]/70 backdrop-blur-sm lg:hidden"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="h-full w-[258px] shadow-2xl"
          >
            <SidebarContent
              collapsed={false}
              onCloseMobile={() => setMobileOpen(false)}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}
    </>
  )
}

export default Sidebar
