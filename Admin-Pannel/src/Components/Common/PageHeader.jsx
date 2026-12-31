const PageHeader = ({ eyebrow, title, subtitle, action }) => (
  <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#E4D8C1] pb-4 sm:flex-row sm:items-center">
    <div>
      {eyebrow && (
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A8752A]">
          {eyebrow}
        </p>
      )}
      <h1 className="text-[22px] font-bold tracking-[-0.025em] text-[#141416] sm:text-[24px]">
        {title}
      </h1>
      {subtitle && <p className="mt-0.5 text-[12.5px] text-[#7A7469]">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
)

export default PageHeader
