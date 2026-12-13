export default function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-4 flex items-center gap-4">
      {Icon && (
        <div className="w-12 h-12 rounded-lg grid place-items-center bg-violet-500/15 text-violet-600">
          <Icon size={22} />
        </div>
      )}
      <div>
        <p className="text-sm text-black/60">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  )
}
