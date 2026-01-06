import { Link } from 'react-router-dom'
import { Users, FileText, Calendar, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react'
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
      gradient: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      link: '/admin/job-request',
    },
    {
      title: 'Active Applicants',
      value: activeApplicants,
      icon: Users,
      gradient: 'from-emerald-500 to-emerald-600',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      link: '/admin/screening',
    },
    {
      title: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      gradient: 'from-violet-500 to-violet-600',
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      link: '/admin/employees',
    },
    {
      title: 'Pending Onboarding',
      value: pendingOnboarding,
      icon: CheckCircle,
      gradient: 'from-amber-500 to-amber-600',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      link: '/admin/onboarding',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
            Dashboard Overview
          </h1>
          <p className="text-slate-500">Welcome back! Here's what's happening today.</p>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link
              key={index}
              to={stat.link}
              className="card-premium group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.iconBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={stat.iconColor} size={24} />
                </div>
                <ArrowRight className="text-slate-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all duration-200" size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                  {stat.value}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recent Activity with Enhanced Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-premium">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Recent Job Requests</h2>
            <Link to="/admin/job-request" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1">
              <span>View all</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {mockJobRequests.slice(0, 3).map((request, index) => (
              <div 
                key={request.id} 
                className="p-4 rounded-xl bg-gradient-to-r from-slate-50 to-white border border-slate-100 hover:border-primary-200 hover:shadow-md transition-all duration-200 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
                      {request.position}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">{request.department}</p>
                  </div>
                  <span className={`badge ${
                    request.status === 'Approved' ? 'badge-success' : 'badge-warning'
                  }`}>
                    {request.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-premium">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Recent Applicants</h2>
            <Link to="/admin/screening" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1">
              <span>View all</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {mockApplicants.slice(0, 3).map((applicant, index) => (
              <div 
                key={applicant.id} 
                className="p-4 rounded-xl bg-gradient-to-r from-slate-50 to-white border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all duration-200 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {applicant.fullName}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">{applicant.position}</p>
                  </div>
                  <span className={`badge ${
                    applicant.status === 'Screening' ? 'badge-info' : 'badge-warning'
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

