import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'
import { mockEmployees } from '../../data/mockData'

const AttendancePage = () => {
  const employee = mockEmployees[0] || {}
  const attendance = employee.attendance || { present: 20, absent: 1, late: 2 }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Attendance</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Present</p>
              <p className="text-3xl font-bold text-gray-900">{attendance.present}</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Absent</p>
              <p className="text-3xl font-bold text-gray-900">{attendance.absent}</p>
            </div>
            <XCircle className="text-red-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Late</p>
              <p className="text-3xl font-bold text-gray-900">{attendance.late}</p>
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
        <h2 className="text-xl font-semibold mb-4">Attendance History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Check In</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Check Out</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Hours</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }, (_, i) => {
                const date = new Date()
                date.setDate(date.getDate() - i)
                return (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{date.toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                        Present
                      </span>
                    </td>
                    <td className="py-3 px-4">9:00 AM</td>
                    <td className="py-3 px-4">6:00 PM</td>
                    <td className="py-3 px-4">8.0 hrs</td>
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

export default AttendancePage

