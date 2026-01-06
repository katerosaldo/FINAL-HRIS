import { Link } from 'react-router-dom'
import { Calendar, DollarSign, TrendingUp, BookOpen, CheckCircle, Clock } from 'lucide-react'
import { mockEmployees } from '../../data/mockData'
import { useAuth } from '../../context/AuthContext'

const DashboardHome = () => {
  const { user } = useAuth()
  // In a real app, fetch employee data based on user
  const employee = mockEmployees[0] || {}

  const stats = [
    {
      title: 'Attendance This Month',
      value: `${employee.attendance?.present || 0} days`,
      icon: Calendar,
      color: 'bg-blue-500',
      link: '/employee/attendance',
    },
    {
      title: 'Monthly Salary',
      value: '₱50,000',
      icon: DollarSign,
      color: 'bg-green-500',
      link: '/employee/payroll',
    },
    {
      title: 'Performance Rating',
      value: employee.performance?.rating || 'N/A',
      icon: TrendingUp,
      color: 'bg-purple-500',
      link: '/employee/performance',
    },
    {
      title: 'Training Courses',
      value: '3 Available',
      icon: BookOpen,
      color: 'bg-orange-500',
      link: '/employee/training',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name || 'Employee'}!</h1>
        <p className="text-gray-600">Here's an overview of your HR information</p>
      </div>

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
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick Actions & Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/employee/attendance"
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Calendar className="text-primary-600" size={20} />
                <span>View Attendance</span>
              </div>
              <span className="text-gray-400">→</span>
            </Link>
            <Link
              to="/employee/payroll"
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <DollarSign className="text-green-600" size={20} />
                <span>View Payroll</span>
              </div>
              <span className="text-gray-400">→</span>
            </Link>
            <Link
              to="/employee/training"
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <BookOpen className="text-orange-600" size={20} />
                <span>Browse Training</span>
              </div>
              <span className="text-gray-400">→</span>
            </Link>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent Updates</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="text-green-600 mt-1" size={18} />
              <div>
                <p className="font-medium text-sm">Attendance Recorded</p>
                <p className="text-xs text-gray-500">Today at 9:00 AM</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock className="text-yellow-600 mt-1" size={18} />
              <div>
                <p className="font-medium text-sm">Performance Review Pending</p>
                <p className="text-xs text-gray-500">Due in 5 days</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <BookOpen className="text-blue-600 mt-1" size={18} />
              <div>
                <p className="font-medium text-sm">New Training Available</p>
                <p className="text-xs text-gray-500">2 new courses</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome

