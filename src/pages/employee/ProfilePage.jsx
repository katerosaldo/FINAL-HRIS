import { mockEmployees } from '../../data/mockData'
import { User, Mail, Phone, MapPin, Briefcase, Calendar } from 'lucide-react'

const ProfilePage = () => {
  // In a real app, fetch employee data based on logged-in user
  const employee = mockEmployees[0] || {}

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="text-primary-600" size={40} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{employee.fullName || 'Employee Name'}</h2>
                <p className="text-gray-600">{employee.position || 'Position'}</p>
                <p className="text-sm text-gray-500">ID: {employee.employeeId || 'E001'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Mail size={16} />
                    <span className="text-sm">Email</span>
                  </div>
                  <p className="font-medium">{employee.email || 'employee@company.com'}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Briefcase size={16} />
                    <span className="text-sm">Department</span>
                  </div>
                  <p className="font-medium">{employee.department || 'Department'}</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Calendar size={16} />
                    <span className="text-sm">Start Date</span>
                  </div>
                  <p className="font-medium">{employee.startDate || '2023-01-01'}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Phone size={16} />
                    <span className="text-sm">Contact Number</span>
                  </div>
                  <p className="font-medium">+63 XXX XXX XXXX</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <MapPin size={16} />
                    <span className="text-sm">Address</span>
                  </div>
                  <p className="font-medium">Metro Manila, Philippines</p>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-gray-600 mb-1">
                    <Briefcase size={16} />
                    <span className="text-sm">Employment Type</span>
                  </div>
                  <p className="font-medium">{employee.employmentType || 'Full-time'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="font-semibold mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                  {employee.status || 'Active'}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Performance Rating</p>
                <p className="text-2xl font-bold">
                  {employee.performance?.rating || 'N/A'}
                  <span className="text-sm text-gray-500">/ 5.0</span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Attendance Rate</p>
                <p className="text-2xl font-bold">95%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage

