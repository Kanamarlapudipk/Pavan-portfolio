export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      <p className="text-blue-400 text-xs font-semibold tracking-widest uppercase mb-2">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-sm max-w-xl">{subtitle}</p>
      )}
    </div>
  )
}
