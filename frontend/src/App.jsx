import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'

import Login from './pages/Login'
import Register from './pages/Register'

import Dashboard from './pages/Dashboard'
import StudentDashboard from './pages/StudentDashboard'
import NotFound from './pages/NotFound'

import StudentList from './pages/students/StudentList'
import AddStudent from './pages/students/AddStudent'
import StudentProfile from './pages/students/StudentProfile'
import EditStudent from './pages/students/EditStudent'

import RoomList from './pages/rooms/RoomList'
import RoomAvailability from './pages/rooms/RoomAvailability'
import RoomAllocation from './pages/rooms/RoomAllocation'
import RoomCategories from './pages/rooms/RoomCategories'

import FeeDetails from './pages/fees/FeeDetails'
import PaymentStatus from './pages/fees/PaymentStatus'
import PendingPayments from './pages/fees/PendingPayments'
import PaymentHistory from './pages/fees/PaymentHistory'

import ComplaintList from './pages/complaints/ComplaintList'
import SubmitComplaint from './pages/complaints/SubmitComplaint'
import StatusTracking from './pages/complaints/StatusTracking'
import ResolveComplaints from './pages/complaints/ResolveComplaints'

import Attendance from './pages/Attendance'
import Visitors from './pages/Visitors'
import NoticeBoard from './pages/NoticeBoard'
import Staff from './pages/Staff'
import Reports from './pages/Reports'
import ProfileSettings from './pages/ProfileSettings'
import ContactHelp from './pages/ContactHelp'

function Protected({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="student-dashboard" element={<StudentDashboard />} />

        <Route path="students" element={<StudentList />} />
        <Route path="students/add" element={<AddStudent />} />
        <Route path="students/:id" element={<StudentProfile />} />
        <Route path="students/:id/edit" element={<EditStudent />} />

        <Route path="rooms" element={<RoomList />} />
        <Route path="rooms/availability" element={<RoomAvailability />} />
        <Route path="rooms/allocation" element={<RoomAllocation />} />
        <Route path="rooms/categories" element={<RoomCategories />} />

        <Route path="fees" element={<FeeDetails />} />
        <Route path="fees/status" element={<PaymentStatus />} />
        <Route path="fees/pending" element={<PendingPayments />} />
        <Route path="fees/history" element={<PaymentHistory />} />

        <Route path="complaints" element={<ComplaintList />} />
        <Route path="complaints/new" element={<SubmitComplaint />} />
        <Route path="complaints/tracking" element={<StatusTracking />} />
        <Route path="complaints/resolve" element={<ResolveComplaints />} />

        <Route path="attendance" element={<Attendance />} />
        <Route path="visitors" element={<Visitors />} />
        <Route path="notices" element={<NoticeBoard />} />
        <Route path="staff" element={<Staff />} />
        <Route path="reports" element={<Reports />} />
        <Route path="profile" element={<ProfileSettings />} />
        <Route path="help" element={<ContactHelp />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
