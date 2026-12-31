import { motion } from 'framer-motion'

const StatCard = ({ label, value, subtitle, icon: Icon, accent = false, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 ${
        accent
          ? 'border-[#2B2A27] bg-gradient-to-br from-[#17181C] to-[#0E0F12] text-white shadow-[0_18px_38px_rgba(14,15,18,0.18)]'
          : 'border-[#E4D8C1] bg-white text-[#141416] shadow-[0_8px_24px_rgba(20,18,14,0.04)] hover:border-[#D9A249] hover:shadow-[0_14px_32px_rgba(179,121,39,0.12)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#D99B38] via-[#F4CA74] to-[#B87D24] ${
          accent ? 'opacity-100' : 'opacity-0 transition-opacity group-hover:opacity-100'
        }`}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-[11px] font-bold uppercase tracking-[0.16em] ${accent ? 'text-[#F3BE63]' : 'text-[#8C8476]'}`}>
            {label}
          </p>
          <p className={`mt-2 text-[28px] font-bold leading-none tracking-[-0.03em] tabular-nums ${accent ? 'text-white' : 'text-[#141416]'}`}>
            {value}
          </p>
          {subtitle && (
            <p className={`mt-2 text-[12px] ${accent ? 'text-white/65' : 'text-[#6B6559]'}`}>
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              accent
                ? 'border-[#E5A94C]/35 bg-[#E5A94C]/15 text-[#F3BE63]'
                : 'border-[#E4D8C1] bg-[#FAF7F2] text-[#A8752A]'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
    </motion.div>
  )
}

export default StatCard
