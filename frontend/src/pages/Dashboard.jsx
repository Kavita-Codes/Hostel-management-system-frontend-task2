import { Users, DoorOpen, BedDouble, Wallet } from 'lucide-react'
import {
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { dashboardStats, feeCollectionData, occupancyData, recentActivities } from '../data/mockData'

export default function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={<span className="font-bold text-black">Welcome back</span>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={dashboardStats.totalStudents} icon={Users} />
        <StatCard title="Total Rooms" value={dashboardStats.totalRooms} icon={DoorOpen} />
        <StatCard title="Available Rooms" value={dashboardStats.availableRooms} icon={BedDouble} />
        <StatCard title="Pending Fees" value={`₹${dashboardStats.pendingFees.toLocaleString()}`} icon={Wallet} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card title="Fee Collection">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={feeCollectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0000001a" vertical={false} />
              <XAxis dataKey="month" stroke="#00000066" fontSize={12} />
              <YAxis stroke="#00000066" fontSize={12} />
              <Tooltip />
              <Bar dataKey="collected" fill="#9b59b6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Room Occupancy">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={occupancyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0000001a" vertical={false} />
              <XAxis dataKey="month" stroke="#00000066" fontSize={12} />
              <YAxis stroke="#00000066" fontSize={12} />
              <Tooltip />
              <Area dataKey="occupied" stroke="#9b59b6" fill="#9b59b633" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="mt-4">
        <Card title="Recent Activities">
          <ul className="divide-y divide-black/5">
            {recentActivities.map((act) => (
              <li key={act.id} className="flex items-center justify-between py-3 gap-3">
                <div className="flex items-center gap-3">
                  <Badge>{act.type}</Badge>
                  <span className="text-sm">{act.text}</span>
                </div>
                <span className="text-xs text-black/60 whitespace-nowrap">{act.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
