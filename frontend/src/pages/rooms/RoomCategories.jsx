import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Badge from '../../components/Badge'
import { rooms } from '../../data/mockData'

const categories = ['Single Room', 'Double Sharing', 'Triple Sharing']

export default function RoomCategories() {
  const data = categories.map((cat) => {
    const list = rooms.filter((r) => r.category === cat)
    const sample = list[0]
    return {
      name: cat,
      count: list.length,
      rent: sample ? sample.rent : 0,
      capacity: sample ? sample.capacity : 0,
    }
  })

  return (
    <div>
      <PageHeader title="Room Categories" subtitle="Room types and their rates" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.map((c) => (
          <Card key={c.name}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{c.name}</h3>
              <Badge>{c.count} Rooms</Badge>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p className="text-black/60">Rent: <span className="text-black font-medium">₹{c.rent}/month</span></p>
              <p className="text-black/60">Bed Capacity: <span className="text-black font-medium">{c.capacity} per room</span></p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-4">
        <Card title="Category Summary">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-black/60 border-b border-black/10">
                <th className="py-3 px-3 font-medium">Category</th>
                <th className="py-3 px-3 font-medium">Total Rooms</th>
                <th className="py-3 px-3 font-medium">Rent (₹)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((c) => (
                <tr key={c.name} className="border-b border-black/5">
                  <td className="py-3 px-3">{c.name}</td>
                  <td className="py-3 px-3">{c.count}</td>
                  <td className="py-3 px-3">₹{c.rent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}
