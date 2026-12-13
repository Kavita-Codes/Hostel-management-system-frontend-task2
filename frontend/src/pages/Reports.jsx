import { Users, DoorOpen, BedDouble, Wallet } from 'lucide-react'
import {
  ResponsiveContainer, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from 'recharts'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import {
  dashboardStats, feeCollectionData, occupancyData, complaintCategoryData, roomCategoryData,
} from '../data/mockData'

const pieColors = ['#9b59b6', '#b984c9', '#d7b8e0']

export default function Reports() {
  return (
    <div>
      <PageHeader title="Reports & Analytics" subtitle="All hostel numbers in one place" />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={dashboardStats.totalStudents} icon={Users} />
        <StatCard title="Total Rooms" value={dashboardStats.totalRooms} icon={DoorOpen} />
        <StatCard title="Available Rooms" value={dashboardStats.availableRooms} icon={BedDouble} />
        <StatCard title="Pending Fees" value={`₹${dashboardStats.pendingFees.toLocaleString()}`} icon={Wallet} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card title="Fee Collection">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={feeCollectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0000001a" vertical={false} />
              <XAxis dataKey="month" stroke="#00000066" fontSize={12} />
              <YAxis stroke="#00000066" fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar dataKey="collected" fill="#9b59b6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="#b984c9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Room Occupancy">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={occupancyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0000001a" vertical={false} />
              <XAxis dataKey="month" stroke="#00000066" fontSize={12} />
              <YAxis stroke="#00000066" fontSize={12} />
              <Tooltip />
              <Legend />
              <Area dataKey="occupied" stroke="#9b59b6" fill="#9b59b633" />
              <Area dataKey="available" stroke="#b984c9" fill="#b984c933" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Complaints by Category">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={complaintCategoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {complaintCategoryData.map((entry, i) => (
                  <Cell key={i} fill={pieColors[i % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Rooms by Category">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={roomCategoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {roomCategoryData.map((entry, i) => (
                  <Cell key={i} fill={pieColors[i % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
