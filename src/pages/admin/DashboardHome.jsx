import { Link } from 'react-router-dom'
import { Users, FileText, Calendar, CheckCircle } from 'lucide-react'
import { mockJobRequests, mockApplicants, mockEmployees } from '../../data/mockData'

const DashboardHome = () => {
  const pendingRequests = mockJobRequests.filter(r => r.status === 'Pending').length
  const activeApplicants = mockApplicants.length
  const totalEmployees = mockEmployees.length
  const pendingOnboarding = mockApplicants.filter(a => a.status === 'Onboarding').length

  const stats = [
    {
      title: 'Pending Job Requests',
      value: pendingRequests,
      icon: FileText,
      color: 'bg-blue-500',
      link: '/admin/job-request',
    },
    {
      title: 'Active Applicants',
      value: activeApplicants,
      icon: Users,
      color: 'bg-green-500',
      link: '/admin/screening',
    },
    {
      title: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      color: 'bg-purple-500',
      link: '/admin/employees',
    },
    {
      title: 'Pending Onboarding',
      value: pendingOnboarding,
      icon: CheckCircle,
      color: 'bg-orange-500',
      link: '/admin/onboarding',
    },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link
              key={index}
              to={stat.link}
              className="card hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent Job Requests</h2>
          <div className="space-y-3">
            {mockJobRequests.slice(0, 3).map((request) => (
              <div key={request.id} className="border-l-4 border-primary-500 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{request.position}</p>
                    <p className="text-sm text-gray-600">{request.department}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded ${
                    request.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {request.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent Applicants</h2>
          <div className="space-y-3">
            {mockApplicants.slice(0, 3).map((applicant) => (
              <div key={applicant.id} className="border-l-4 border-green-500 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{applicant.fullName}</p>
                    <p className="text-sm text-gray-600">{applicant.position}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded ${
                    applicant.status === 'Screening' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                  }`}>
                    {applicant.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome

