import { useState } from 'react'
import { mockApplicants, mockInterviewStages } from '../../data/mockData'
import { Calendar, User, CheckCircle, XCircle } from 'lucide-react'

const InterviewManagementPage = () => {
  const [applicants, setApplicants] = useState(mockApplicants)
  const [selectedApplicant, setSelectedApplicant] = useState(null)
  const [showAssignForm, setShowAssignForm] = useState(false)
  const [formData, setFormData] = useState({
    interviewer: '',
    stage: '',
    date: '',
    time: '',
  })

  const interviewApplicants = applicants.filter(app => app.status === 'Interview')

  const handleAssignInterview = (e) => {
    e.preventDefault()
    if (selectedApplicant) {
      setApplicants(applicants.map(app => {
        if (app.id === selectedApplicant.id) {
          return {
            ...app,
            interviewStage: formData.stage,
            interviewer: formData.interviewer,
            interviewDate: formData.date,
            interviewTime: formData.time,
            status: 'Interview Scheduled',
          }
        }
        return app
      }))
      setFormData({ interviewer: '', stage: '', date: '', time: '' })
      setShowAssignForm(false)
      setSelectedApplicant(null)
    }
  }

  const handleInterviewResult = (applicantId, result) => {
    setApplicants(applicants.map(app => {
      if (app.id === applicantId) {
        return {
          ...app,
          status: result === 'pass' ? 'Onboarding' : 'Rejected',
          interviewResult: result,
        }
      }
      return app
    }))
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Interview Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applicant List */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Interview Candidates</h2>
            <div className="space-y-4">
              {interviewApplicants.map((applicant) => (
                <div
                  key={applicant.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedApplicant?.id === applicant.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSelectedApplicant(applicant)
                    setShowAssignForm(false)
                  }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{applicant.fullName}</h3>
                      <p className="text-sm text-gray-600">{applicant.position}</p>
                      <p className="text-xs text-gray-500">{applicant.email}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded ${
                      applicant.status === 'Interview Scheduled' ? 'bg-purple-100 text-purple-800' :
                      applicant.status === 'Interview' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {applicant.status}
                    </span>
                  </div>

                  {applicant.interviewStage && (
                    <div className="mt-3 flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{applicant.interviewStage}</span>
                      </div>
                      {applicant.interviewer && (
                        <div className="flex items-center space-x-1">
                          <User size={14} />
                          <span>{applicant.interviewer}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {interviewApplicants.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No applicants in interview stage
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interview Assignment & Actions */}
        <div className="lg:col-span-1">
          {selectedApplicant && (
            <div className="card sticky top-6 space-y-4">
              <h2 className="text-xl font-semibold">Interview Details</h2>
              
              <div>
                <h3 className="font-semibold">{selectedApplicant.fullName}</h3>
                <p className="text-sm text-gray-600">{selectedApplicant.position}</p>
              </div>

              {selectedApplicant.interviewStage ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Stage</p>
                    <p className="font-medium">{selectedApplicant.interviewStage}</p>
                  </div>
                  {selectedApplicant.interviewer && (
                    <div>
                      <p className="text-sm text-gray-600">Interviewer</p>
                      <p className="font-medium">{selectedApplicant.interviewer}</p>
                    </div>
                  )}
                  {selectedApplicant.interviewDate && (
                    <div>
                      <p className="text-sm text-gray-600">Date & Time</p>
                      <p className="font-medium">
                        {selectedApplicant.interviewDate} {selectedApplicant.interviewTime}
                      </p>
                    </div>
                  )}

                  <div className="pt-4 border-t space-y-2">
                    <button
                      onClick={() => handleInterviewResult(selectedApplicant.id, 'pass')}
                      className="btn-primary w-full flex items-center justify-center space-x-2"
                    >
                      <CheckCircle size={18} />
                      <span>Pass Interview</span>
                    </button>
                    <button
                      onClick={() => handleInterviewResult(selectedApplicant.id, 'fail')}
                      className="btn-danger w-full flex items-center justify-center space-x-2"
                    >
                      <XCircle size={18} />
                      <span>Fail Interview</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {!showAssignForm ? (
                    <button
                      onClick={() => setShowAssignForm(true)}
                      className="btn-primary w-full"
                    >
                      Assign Interview
                    </button>
                  ) : (
                    <form onSubmit={handleAssignInterview} className="space-y-3">
                      <div>
                        <label className="label">Interview Stage</label>
                        <select
                          className="input-field"
                          value={formData.stage}
                          onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                          required
                        >
                          <option value="">Select Stage</option>
                          {mockInterviewStages.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="label">Interviewer</label>
                        <input
                          type="text"
                          className="input-field"
                          value={formData.interviewer}
                          onChange={(e) => setFormData({ ...formData, interviewer: e.target.value })}
                          placeholder="Enter interviewer name"
                          required
                        />
                      </div>

                      <div>
                        <label className="label">Date</label>
                        <input
                          type="date"
                          className="input-field"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="label">Time</label>
                        <input
                          type="time"
                          className="input-field"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          required
                        />
                      </div>

                      <div className="flex space-x-2">
                        <button
                          type="button"
                          onClick={() => setShowAssignForm(false)}
                          className="btn-secondary flex-1"
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn-primary flex-1">
                          Assign
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          )}

          {!selectedApplicant && (
            <div className="card">
              <p className="text-gray-500 text-center py-8">
                Select an applicant to manage interview
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default InterviewManagementPage

