import { Routes, Route } from 'react-router-dom'
import Layout from '../../components/shared/Layout'
import DashboardHome from './DashboardHome'
import ProfilePage from './ProfilePage'
import AttendancePage from './AttendancePage'
import PayrollPage from './PayrollPage'
import TrainingPage from './TrainingPage'
import PerformancePage from './PerformancePage'
import OffboardingPage from './OffboardingPage'

const EmployeeDashboard = () => {
  const navItems = [
    { path: '/employee', label: 'Dashboard' },
    { path: '/employee/profile', label: 'My Profile' },
    { path: '/employee/attendance', label: 'Attendance' },
    { path: '/employee/payroll', label: 'Payroll' },
    { path: '/employee/training', label: 'Training' },
    { path: '/employee/performance', label: 'Performance' },
    { path: '/employee/offboarding', label: 'Resignation' },
  ]

  return (
    <Layout title="Employee Dashboard" navItems={navItems}>
      <Routes>
        <Route index element={<DashboardHome />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="payroll" element={<PayrollPage />} />
        <Route path="training" element={<TrainingPage />} />
        <Route path="performance" element={<PerformancePage />} />
        <Route path="offboarding" element={<OffboardingPage />} />
      </Routes>
    </Layout>
  )
}

export default EmployeeDashboard

