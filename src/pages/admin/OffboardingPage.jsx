import { useState } from 'react'
import { CheckCircle, XCircle, FileText, Clock } from 'lucide-react'

const OffboardingPage = () => {
  const [exitRequests, setExitRequests] = useState([
    {
      id: 'EXIT-001',
      employeeName: 'John Doe',
      employeeId: 'E001',
      department: 'Engineering',
      resignationDate: '2024-02-01',
      lastWorkingDay: '2024-02-28',
      status: 'Pending',
      checklist: {
        clearance: false,
        equipmentReturn: false,
        finalPay: false,
        exitInterview: false,
      },
    },
  ])

  const handleChecklistUpdate = (requestId, item) => {
    setExitRequests(exitRequests.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          checklist: {
            ...req.checklist,
            [item]: !req.checklist[item],
          },
        }
      }
      return req
    }))
  }

  const getCompletionStatus = (checklist) => {
    const completed = Object.values(checklist).filter(Boolean).length
    const total = Object.keys(checklist).length
    return { completed, total, percentage: Math.round((completed / total) * 100) }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Offboarding Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Exits</p>
              <p className="text-3xl font-bold text-gray-900">
                {exitRequests.filter(r => r.status === 'Pending').length}
              </p>
            </div>
            <Clock className="text-yellow-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-3xl font-bold text-gray-900">
                {exitRequests.filter(r => r.status === 'In Progress').length}
              </p>
            </div>
            <FileText className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-3xl font-bold text-gray-900">
                {exitRequests.filter(r => r.status === 'Completed').length}
              </p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {exitRequests.map((request) => {
          const completion = getCompletionStatus(request.checklist)
          return (
            <div key={request.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{request.employeeName}</h3>
                  <p className="text-sm text-gray-600">ID: {request.employeeId} | {request.department}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Resignation Date: {request.resignationDate} | Last Working Day: {request.lastWorkingDay}
                  </p>
                </div>
                <span className={`px-3 py-1 text-sm rounded ${
                  request.status === 'Completed' ? 'bg-green-100 text-green-800' :
                  request.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {request.status}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">Exit Checklist Progress</h4>
                  <span className="text-sm text-gray-600">
                    {completion.completed}/{completion.total} ({completion.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all"
                    style={{ width: `${completion.percentage}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: 'clearance', label: 'Clearance', icon: FileText },
                  { key: 'equipmentReturn', label: 'Equipment Return', icon: CheckCircle },
                  { key: 'finalPay', label: 'Final Pay', icon: FileText },
                  { key: 'exitInterview', label: 'Exit Interview', icon: CheckCircle },
                ].map((item) => {
                  const Icon = item.icon
                  const isCompleted = request.checklist[item.key]
                  return (
                    <div
                      key={item.key}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        isCompleted
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleChecklistUpdate(request.id, item.key)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Icon
                            className={isCompleted ? 'text-green-600' : 'text-gray-400'}
                            size={20}
                          />
                          <span className={`font-medium ${isCompleted ? 'text-green-800' : 'text-gray-700'}`}>
                            {item.label}
                          </span>
                        </div>
                        {isCompleted ? (
                          <CheckCircle className="text-green-600" size={20} />
                        ) : (
                          <XCircle className="text-gray-400" size={20} />
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {completion.percentage === 100 && request.status !== 'Completed' && (
                <div className="mt-4 pt-4 border-t">
                  <button
                    onClick={() => {
                      setExitRequests(exitRequests.map(r =>
                        r.id === request.id ? { ...r, status: 'Completed' } : r
                      ))
                    }}
                    className="btn-primary w-full"
                  >
                    Mark as Completed
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default OffboardingPage

