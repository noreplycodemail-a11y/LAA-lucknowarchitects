const STYLES = {
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Visible: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Replied: 'bg-blue-50 text-blue-700 border-blue-200',
  Upcoming: 'bg-amber-50 text-amber-800 border-amber-200',
  Completed: 'bg-stone-100 text-stone-600 border-stone-200',
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  'Pending No.': 'bg-amber-50 text-amber-800 border-amber-200',
  'Under Review': 'bg-sky-50 text-sky-700 border-sky-200',
  'In Review': 'bg-sky-50 text-sky-700 border-sky-200',
  New: 'bg-amber-50 text-amber-800 border-amber-200',
  Open: 'bg-rose-50 text-rose-700 border-rose-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  Draft: 'bg-stone-100 text-stone-600 border-stone-200',
}

const StatusBadge = ({ status }) => {
  const cls = STYLES[status] || 'bg-stone-100 text-stone-700 border-stone-200'
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-[0.04em] whitespace-nowrap ${cls}`}>
      {status}
    </span>
  )
}

export default StatusBadge
