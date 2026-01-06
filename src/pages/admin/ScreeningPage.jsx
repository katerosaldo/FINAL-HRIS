import { useState } from 'react'
import { mockApplicants } from '../../data/mockData'
import { FileText, Check, X, ArrowRight } from 'lucide-react'

const ScreeningPage = () => {
  const [applicants, setApplicants] = useState(mockApplicants)
  const [selectedApplicant, setSelectedApplicant] = useState(null)

  const handleAction = (applicantId, action) => {
    setApplicants(applicants.map(app => {
      if (app.id === applicantId) {
        return {
          ...app,
          status: action === 'pass' ? 'Interview' : action === 'reject' ? 'Rejected' : app.status
        }
      }
      return app
    }))
    if (action === 'pass') {
      setSelectedApplicant(null)
    }
  }

  const getQualificationStatus = (applicant) => {
    const checks = {
      experience: applicant.yearsOfExperience >= 3,
      location: applicant.location === 'Metro Manila',
      age: applicant.age >= 22 && applicant.age <= 45,
      boardPasser: applicant.boardPasser,
      mastersDegree: applicant.mastersDegree,
    }
    const passed = Object.values(checks).filter(Boolean).length
    return { checks, passed, total: Object.keys(checks).length }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Applicant Screening</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applicant List */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Applicant List</h2>
            <div className="space-y-4">
              {applicants.filter(app => app.status === 'Screening').map((applicant) => {
                const qual = getQualificationStatus(applicant)
                return (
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
                        <p className="text-xs text-gray-500">{applicant.email}</p>
                      </div>
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                        {applicant.status}
                      </span>
                    </div>
                    
                    <div className="mt-3 flex items-center space-x-4 text-sm">
                      <span className="text-gray-600">
                        Qualification: {qual.passed}/{qual.total}
                      </span>
                      <span className="text-gray-600">
                        Experience: {applicant.yearsOfExperience} years
                      </span>
                    </div>
                  </div>
                )
              })}
              
              {applicants.filter(app => app.status === 'Screening').length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No applicants in screening stage
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Applicant Details & Actions */}
        <div className="lg:col-span-1">
          {selectedApplicant ? (
            <div className="card sticky top-6">
              <h2 className="text-xl font-semibold mb-4">Applicant Details</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">{selectedApplicant.fullName}</h3>
                  <p className="text-sm text-gray-600">{selectedApplicant.position}</p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Resume</h4>
                  <div className="flex items-center space-x-2 text-sm text-primary-600">
                    <FileText size={16} />
                    <span>{selectedApplicant.resume}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Valid ID</h4>
                  <div className="flex items-center space-x-2 text-sm text-primary-600">
                    <FileText size={16} />
                    <span>{selectedApplicant.validId}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Qualification Checklist</h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Years of Experience', value: selectedApplicant.yearsOfExperience >= 3, detail: `${selectedApplicant.yearsOfExperience} years` },
                      { label: 'Location (Metro Manila)', value: selectedApplicant.location === 'Metro Manila', detail: selectedApplicant.location },
                      { label: 'Age Requirement (22-45)', value: selectedApplicant.age >= 22 && selectedApplicant.age <= 45, detail: `${selectedApplicant.age} years old` },
                      { label: 'Board Passer', value: selectedApplicant.boardPasser, detail: selectedApplicant.boardPasser ? 'Yes' : 'No' },
                      { label: 'Master\'s Degree', value: selectedApplicant.mastersDegree, detail: selectedApplicant.mastersDegree ? 'Yes' : 'No' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {item.value ? (
                            <Check className="text-green-600" size={18} />
                          ) : (
                            <X className="text-red-600" size={18} />
                          )}
                          <span className="text-sm">{item.label}</span>
                        </div>
                        <span className="text-xs text-gray-500">{item.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <button
                    onClick={() => handleAction(selectedApplicant.id, 'pass')}
                    className="btn-primary w-full flex items-center justify-center space-x-2"
                  >
                    <Check size={18} />
                    <span>Pass & Proceed to Interview</span>
                  </button>
                  <button
                    onClick={() => handleAction(selectedApplicant.id, 'reject')}
                    className="btn-danger w-full flex items-center justify-center space-x-2"
                  >
                    <X size={18} />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <p className="text-gray-500 text-center py-8">
                Select an applicant to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ScreeningPage

