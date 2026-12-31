import { Bell, ExternalLink, Menu } from 'lucide-react'

const Topbar = ({ onToggleSidebar }) => {
  return (
    <header className="sticky top-0 z-30 flex h-[60px] shrink-0 items-center justify-between gap-3 border-b border-[#E4D8C1] bg-white/95 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Hamburger Toggle + Minimal Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation sidebar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4D8C1] bg-[#FAF7F2] text-[#141416] transition-colors hover:border-[#D99B38] hover:bg-white"
        >
          <Menu className="h-[18px] w-[18px]" />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[13.5px] font-bold tracking-[-0.01em] text-[#141416]">
            LAA Admin
          </span>
          <span className="hidden h-3.5 w-px bg-[#DFD4BF] sm:block" aria-hidden="true" />
          <span className="hidden text-[12px] font-medium text-[#7A7469] sm:block">
            Lucknow Architects Association
          </span>
        </div>
      </div>

      {/* Right: Minimal Actions */}
      <div className="flex items-center gap-2.5">
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E4D8C1] bg-[#FAF7F2] px-3 text-[12px] font-semibold text-[#141416] transition-colors hover:border-[#D99B38] hover:text-[#A8752A]"
        >
          <span className="hidden sm:inline">Live Site</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#B37927]" />
        </a>

        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4D8C1] bg-[#FAF7F2] text-[#141416] transition-colors hover:border-[#D99B38]"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#D99B38]" />
        </button>

        <span
          title="LAA Secretariat"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#121316] text-[11.5px] font-bold text-[#F3BE63]"
        >
          LA
        </span>
      </div>
    </header>
  )
}

export default Topbar
