import { Routes, Route } from 'react-router-dom'
import Layout from '../../components/shared/Layout'
import JobListingsPage from './JobListingsPage'
import ApplicationFormPage from './ApplicationFormPage'
import ApplicationStatusPage from './ApplicationStatusPage'

const ApplicantPortal = () => {
  const navItems = [
    { path: '/applicant', label: 'Job Listings' },
    { path: '/applicant/apply', label: 'Apply Now' },
    { path: '/applicant/status', label: 'Application Status' },
  ]

  return (
    <Layout title="Talent Application Portal" navItems={navItems}>
      <Routes>
        <Route index element={<JobListingsPage />} />
        <Route path="apply" element={<ApplicationFormPage />} />
        <Route path="apply/:jobId" element={<ApplicationFormPage />} />
        <Route path="status" element={<ApplicationStatusPage />} />
      </Routes>
    </Layout>
  )
}

export default ApplicantPortal

