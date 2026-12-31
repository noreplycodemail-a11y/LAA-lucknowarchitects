import { useState } from 'react'
import { CalendarDays, MapPin, Plus } from 'lucide-react'
import PageHeader from '../Components/Common/PageHeader'
import StatusBadge from '../Components/Common/StatusBadge'
import { EVENTS_SEED } from '../data/adminData'

const EventsPage = () => {
  const [events] = useState(EVENTS_SEED)
  return (
    <div>
      <PageHeader
        eyebrow="Calendar & LAF"
        title="Events & Festivals"
        subtitle="Manage LAF 3.0 flagship details, knowledge sessions, and community events."
        action={
          <button type="button" onClick={() => alert('Create Event modal ready to connect with backend.')} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141416] px-5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#F3BE63] hover:bg-[#B37927] hover:text-white">
            <Plus className="h-4 w-4" /> Add Event
          </button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {events.map((ev) => (
          <div key={ev.id} className="flex flex-col justify-between rounded-2xl border border-[#E4D8C1] bg-white p-6 shadow-[0_8px_22px_rgba(20,18,14,0.04)]">
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-[#FAF4E8] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#A8752A]">{ev.category}</span>
              <StatusBadge status={ev.status} />
            </div>
            <h3 className="mt-3 text-[18px] font-bold text-[#141416]">{ev.title}</h3>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#F0E9DC] pt-3.5 text-[13px] text-[#57544E]">
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-[#C8923E]" />{ev.dates}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#C8923E]" />{ev.venue}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default EventsPage
