import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  FileCheck2,
  Image,
  MessageSquare,
  Trophy,
  Users,
} from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import {
  ADMIN_STATS,
  INQUIRIES_SEED,
  MEMBERSHIP_APPLICATIONS_SEED,
} from '../data/adminData'

const KPI_ITEMS = [
  {
    label: 'Members',
    value: ADMIN_STATS.totalMembers,
    meta: 'Verified registry',
    icon: Users,
    dark: true,
    to: '/members',
  },
  {
    label: 'Pending Requests',
    value: MEMBERSHIP_APPLICATIONS_SEED.filter((a) => a.status !== 'Approved').length,
    meta: 'Awaiting review',
    icon: FileCheck2,
    to: '/applications',
  },
  {
    label: 'Gallery Albums',
    value: ADMIN_STATS.galleryAlbums,
    meta: `${ADMIN_STATS.publishedBlogs} Blogs · ${ADMIN_STATS.competitions} Contests`,
    icon: Image,
    to: '/gallery',
  },
  {
    label: 'New Inquiries',
    value: INQUIRIES_SEED.filter((i) => i.status === 'New').length,
    meta: 'Needs response',
    icon: AlertCircle,
    to: '/inquiries',
  },
]

const QUICK_LINKS = [
  { label: 'Team LAA', to: '/team', icon: Users },
  { label: 'Blogs', to: '/blogs', icon: BookOpen },
  { label: 'Events', to: '/events', icon: CalendarDays },
  { label: 'Competitions', to: '/competitions', icon: Trophy },
  { label: 'Gallery', to: '/gallery', icon: Image },
  { label: 'Partners', to: '/partners', icon: Building2 },
]

const DashboardPage = () => {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Quick snapshot of LAA members, requests & content."
        action={
          <Link
            to="/applications"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#141416] px-4 text-[12px] font-bold tracking-[0.04em] text-[#F3BE63] transition-colors hover:bg-[#B37927] hover:text-white"
          >
            <FileCheck2 className="h-3.5 w-3.5" />
            Review Requests
          </Link>
        }
      />

      {/* Minimal Single-Row KPI Strip */}
      <div className="grid grid-cols-2 gap-3.5 xl:grid-cols-4">
        {KPI_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`group flex items-center justify-between gap-3 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                item.dark
                  ? 'border-[#2B2A27] bg-[#121316] text-white shadow-[0_10px_24px_rgba(14,15,18,0.16)]'
                  : 'border-[#E4D8C1] bg-white text-[#141416] shadow-[0_4px_14px_rgba(20,18,14,0.03)] hover:border-[#D99B38]'
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`truncate text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    item.dark ? 'text-[#F3BE63]' : 'text-[#8C8476]'
                  }`}
                >
                  {item.label}
                </p>
                <p className="mt-1 text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                  {item.value}
                </p>
                <p
                  className={`mt-1 truncate text-[11.5px] ${
                    item.dark ? 'text-white/55' : 'text-[#7A7469]'
                  }`}
                >
                  {item.meta}
                </p>
              </div>
              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  item.dark
                    ? 'bg-[#E5A94C]/15 text-[#F3BE63]'
                    : 'bg-[#FAF7F2] text-[#A8752A]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
            </Link>
          )
        })}
      </div>

      {/* Main Split Grid */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* Recent Membership Applications */}
        <div className="overflow-hidden rounded-xl border border-[#E4D8C1] bg-white shadow-[0_4px_16px_rgba(20,18,14,0.03)] lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#EFE7D8] px-5 py-3.5">
            <h2 className="text-[14.5px] font-bold text-[#141416]">
              Recent Applications
            </h2>
            <Link
              to="/applications"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#A8752A] hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#EFE7D8] bg-[#FAF7F2] text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A571E]">
                  <th className="px-5 py-2.5">Applicant</th>
                  <th className="px-4 py-2.5">Category</th>
                  <th className="px-4 py-2.5">Fee</th>
                  <th className="px-4 py-2.5">Date</th>
                  <th className="px-5 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E9DC]">
                {MEMBERSHIP_APPLICATIONS_SEED.map((app) => (
                  <tr key={app.id} className="hover:bg-[#FAF7F2]/70">
                    <td className="whitespace-nowrap px-5 py-3 font-semibold text-[#141416]">
                      {app.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#57544E]">
                      {app.type}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#141416] tabular-nums">
                      {app.fee}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#7A7469]">
                      {app.date}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right">
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Compact Column */}
        <div className="space-y-5 lg:col-span-4">
          {/* Quick Links */}
          <div className="rounded-xl border border-[#E4D8C1] bg-white p-5 shadow-[0_4px_16px_rgba(20,18,14,0.03)]">
            <h2 className="text-[14.5px] font-bold text-[#141416]">Quick Access</h2>
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              {QUICK_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex items-center gap-2 rounded-lg border border-[#EAE1D0] bg-[#FAF7F2] px-3 py-2.5 text-[12.5px] font-semibold text-[#141416] transition-colors hover:border-[#D99B38] hover:bg-white hover:text-[#A8752A]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#B37927]" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Recent Inquiries */}
          <div className="rounded-xl border border-[#E4D8C1] bg-white p-5 shadow-[0_4px_16px_rgba(20,18,14,0.03)]">
            <div className="flex items-center justify-between">
              <h2 className="text-[14.5px] font-bold text-[#141416]">Recent Inquiries</h2>
              <Link
                to="/inquiries"
                className="text-[12px] font-semibold text-[#A8752A] hover:underline"
              >
                All
              </Link>
            </div>
            <ul className="mt-3 divide-y divide-[#F0E9DC]">
              {INQUIRIES_SEED.map((inq) => (
                <li
                  key={inq.id}
                  className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#141416]">
                      <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#B37927]" />
                      <span className="truncate">{inq.name}</span>
                    </p>
                    <p className="truncate text-[11.5px] text-[#7A7469]">{inq.subject}</p>
                  </div>
                  <StatusBadge status={inq.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
