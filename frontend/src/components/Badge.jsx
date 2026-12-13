export default function Badge({ children }) {
  return (
    <span className="inline-block px-2 py-0.5 text-xs rounded-full border bg-violet-500/15 text-violet-600 border-violet-500/30">
      {children}
    </span>
  )
}
