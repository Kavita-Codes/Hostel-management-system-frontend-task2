export default function Card({ title, action, children, className = '' }) {
  return (
    <div className={`rounded-xl border border-black/10 bg-white p-4 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-3">
          {title && <h2 className="font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </div>
  )
}
