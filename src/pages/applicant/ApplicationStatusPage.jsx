import { useState, useEffect } from 'react'
import { CheckCircle, Clock, XCircle, FileText } from 'lucide-react'

const ApplicationStatusPage = () => {
  const [application, setApplication] = useState(null)

  useEffect(() => {
    // Load saved application data
    const savedData = localStorage.getItem('application_data')
    if (savedData) {
      const data = JSON.parse(savedData)
      setApplication({
        ...data,
        status: 'Under Review',
        submittedDate: new Date().toISOString().split('T')[0],
        applicationId: 'APP-' + Date.now().toString().slice(-6),
      })
    }
  }, [])

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="text-green-600" size={24} />
      case 'Rejected':
        return <XCircle className="text-red-600" size={24} />
      default:
        return <Clock className="text-yellow-600" size={24} />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800'
      case 'Rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  if (!application) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center py-12">
          <FileText className="mx-auto text-gray-400 mb-4" size={48} />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Application Found</h2>
          <p className="text-gray-600 mb-6">
            You haven't submitted any applications yet.
          </p>
          <a href="/applicant/apply" className="btn-primary inline-block">
            Apply Now
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Application Status</h1>

      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">{application.position}</h2>
            <p className="text-sm text-gray-600">{application.department}</p>
            <p className="text-xs text-gray-500 mt-1">
              Application ID: {application.applicationId}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusIcon(application.status)}
            <span className={`px-3 py-1 text-sm rounded font-medium ${getStatusColor(application.status)}`}>
              {application.status}
            </span>
          </div>
        </div>

        <div className="border-t pt-4">
          <p className="text-sm text-gray-600">
            Submitted on: {new Date(application.submittedDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Application Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Full Name</p>
            <p className="font-medium">{application.fullName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium">{application.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Employment Type</p>
            <p className="font-medium">{application.employmentType}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Preferred Start Date</p>
            <p className="font-medium">{application.startDate}</p>
          </div>
        </div>
      </div>

      {application.status === 'Under Review' && (
        <div className="card bg-blue-50 border border-blue-200">
          <div className="flex items-start space-x-3">
            <Clock className="text-blue-600 mt-1" size={20} />
            <div>
              <p className="font-medium text-blue-900 mb-1">Application Under Review</p>
              <p className="text-sm text-blue-700">
                Your application is currently being reviewed by our HR team. 
                We will notify you via email once a decision has been made.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ApplicationStatusPage

