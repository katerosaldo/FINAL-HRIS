import { useState } from 'react'
import { mockApplicants } from '../../data/mockData'
import { CheckCircle, UserPlus, FileText } from 'lucide-react'

const OnboardingApprovalPage = () => {
  const [applicants, setApplicants] = useState(mockApplicants)
  const [selectedApplicant, setSelectedApplicant] = useState(null)

  const onboardingApplicants = applicants.filter(app => app.status === 'Onboarding')

  const generateEmployeeId = () => {
    const count = onboardingApplicants.length + 1
    return `E${String(count).padStart(3, '0')}`
  }

  const handleApprove = (applicantId) => {
    const applicant = applicants.find(app => app.id === applicantId)
    if (applicant) {
      const employeeId = generateEmployeeId()
      
      // In a real app, this would create an employee record
      alert(`Applicant ${applicant.fullName} has been approved and converted to Employee with ID: ${employeeId}`)
      
      setApplicants(applicants.map(app => {
        if (app.id === applicantId) {
          return {
            ...app,
            status: 'Approved',
            employeeId: employeeId,
          }
        }
        return app
      }))
      setSelectedApplicant(null)
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Onboarding Approval</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applicant List */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Pending Onboarding Approval</h2>
            <div className="space-y-4">
              {onboardingApplicants.map((applicant) => (
                <div
                  key={applicant.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedApplicant?.id === applicant.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedApplicant(applicant)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{applicant.fullName}</h3>
                      <p className="text-sm text-gray-600">{applicant.position}</p>
                      <p className="text-xs text-gray-500">{applicant.department}</p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded">
                      {applicant.status}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center space-x-4 text-sm text-gray-600">
                    <span>Start Date: {applicant.startDate}</span>
                    <span>Type: {applicant.employmentType}</span>
                  </div>
                </div>
              ))}

              {onboardingApplicants.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No applicants pending onboarding approval
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Applicant Details & Approval */}
        <div className="lg:col-span-1">
          {selectedApplicant ? (
            <div className="card sticky top-6">
              <h2 className="text-xl font-semibold mb-4">Applicant Profile</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{selectedApplicant.fullName}</h3>
                  <p className="text-sm text-gray-600">{selectedApplicant.email}</p>
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Position</p>
                    <p className="font-medium">{selectedApplicant.position}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Department</p>
                    <p className="font-medium">{selectedApplicant.department}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Employment Type</p>
                    <p className="font-medium">{selectedApplicant.employmentType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Start Date</p>
                    <p className="font-medium">{selectedApplicant.startDate}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="mb-3">
                    <div className="flex items-center space-x-2 text-sm text-primary-600 mb-2">
                      <FileText size={16} />
                      <span>{selectedApplicant.resume}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-primary-600">
                      <FileText size={16} />
                      <span>{selectedApplicant.validId}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleApprove(selectedApplicant.id)}
                    className="btn-primary w-full flex items-center justify-center space-x-2"
                  >
                    <UserPlus size={18} />
                    <span>Approve & Generate Employee Profile</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <p className="text-gray-500 text-center py-8">
                Select an applicant to review and approve
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default OnboardingApprovalPage

