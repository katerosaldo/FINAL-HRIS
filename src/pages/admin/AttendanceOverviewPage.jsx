import { mockEmployees } from '../../data/mockData'
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'

const AttendanceOverviewPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Attendance Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Present</p>
              <p className="text-3xl font-bold text-gray-900">
                {mockEmployees.reduce((sum, e) => sum + e.attendance.present, 0)}
              </p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Absent</p>
              <p className="text-3xl font-bold text-gray-900">
                {mockEmployees.reduce((sum, e) => sum + e.attendance.absent, 0)}
              </p>
            </div>
            <XCircle className="text-red-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Late</p>
              <p className="text-3xl font-bold text-gray-900">
                {mockEmployees.reduce((sum, e) => sum + e.attendance.late, 0)}
              </p>
            </div>
            <Clock className="text-yellow-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Attendance Rate</p>
              <p className="text-3xl font-bold text-gray-900">95%</p>
            </div>
            <Calendar className="text-primary-600" size={32} />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Employee Attendance Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Employee</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Department</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Present</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Absent</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Late</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Rate</th>
              </tr>
            </thead>
            <tbody>
              {mockEmployees.map((employee) => {
                const total = employee.attendance.present + employee.attendance.absent + employee.attendance.late
                const rate = total > 0 ? Math.round((employee.attendance.present / total) * 100) : 0
                return (
                  <tr key={employee.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{employee.fullName}</td>
                    <td className="py-3 px-4">{employee.department}</td>
                    <td className="py-3 px-4">
                      <span className="text-green-600 font-medium">{employee.attendance.present}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-red-600 font-medium">{employee.attendance.absent}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-yellow-600 font-medium">{employee.attendance.late}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${
                        rate >= 95 ? 'text-green-600' : rate >= 80 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {rate}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AttendanceOverviewPage

