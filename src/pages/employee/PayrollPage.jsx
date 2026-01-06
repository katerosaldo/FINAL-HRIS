import { DollarSign, Calendar, FileText } from 'lucide-react'

const PayrollPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Payroll</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Monthly Salary</p>
              <p className="text-3xl font-bold text-gray-900">₱50,000</p>
            </div>
            <DollarSign className="text-green-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">This Month</p>
              <p className="text-3xl font-bold text-gray-900">₱50,000</p>
            </div>
            <Calendar className="text-primary-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Payslips</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <FileText className="text-blue-600" size={32} />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Payroll History</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Period</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Gross Salary</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Deductions</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Net Salary</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }, (_, i) => {
                const date = new Date()
                date.setMonth(date.getMonth() - i)
                return (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</td>
                    <td className="py-3 px-4">₱50,000</td>
                    <td className="py-3 px-4">₱5,000</td>
                    <td className="py-3 px-4 font-medium">₱45,000</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                        Paid
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        View Payslip
                      </button>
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

export default PayrollPage

