import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

const Modal = ({ open, title, subtitle, onClose, children, maxWidth = 'max-w-lg' }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0E0F12]/70 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full ${maxWidth} overflow-hidden rounded-2xl border border-[#E4D8C1] bg-white shadow-2xl`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#EFE7D8] bg-[#121316] px-6 py-4 text-white">
            <div>
              <h3 className="text-[17px] font-bold">{title}</h3>
              {subtitle && <p className="mt-0.5 text-[12px] text-white/65">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#E5A94C] hover:text-[#141416]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-[75vh] overflow-y-auto p-6">{children}</div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

export default Modal
