import { Routes, Route } from 'react-router-dom'
import Layout from '../../components/shared/Layout'
import DashboardHome from './DashboardHome'
import JobRequestPage from './JobRequestPage'
import ScreeningPage from './ScreeningPage'
import InterviewManagementPage from './InterviewManagementPage'
import OnboardingApprovalPage from './OnboardingApprovalPage'
import EmployeeListPage from './EmployeeListPage'
import AttendanceOverviewPage from './AttendanceOverviewPage'
import OffboardingPage from './OffboardingPage'

const AdminDashboard = () => {
  const navItems = [
    { path: '/admin', label: 'Dashboard' },
    { path: '/admin/job-request', label: 'Job Request' },
    { path: '/admin/screening', label: 'Applicant Screening' },
    { path: '/admin/interview', label: 'Interview Management' },
    { path: '/admin/onboarding', label: 'Onboarding Approval' },
    { path: '/admin/employees', label: 'Employee List' },
    { path: '/admin/attendance', label: 'Attendance Overview' },
    { path: '/admin/offboarding', label: 'Offboarding' },
  ]

  return (
    <Layout title="Admin Dashboard" navItems={navItems}>
      <Routes>
        <Route index element={<DashboardHome />} />
        <Route path="job-request" element={<JobRequestPage />} />
        <Route path="screening" element={<ScreeningPage />} />
        <Route path="interview" element={<InterviewManagementPage />} />
        <Route path="onboarding" element={<OnboardingApprovalPage />} />
        <Route path="employees" element={<EmployeeListPage />} />
        <Route path="attendance" element={<AttendanceOverviewPage />} />
        <Route path="offboarding" element={<OffboardingPage />} />
      </Routes>
    </Layout>
  )
}

export default AdminDashboard

