import { useState } from 'react'
import { FileText, Calendar, AlertCircle } from 'lucide-react'

const OffboardingPage = () => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    resignationDate: '',
    lastWorkingDay: '',
    reason: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock submission
    console.log('Resignation submitted:', formData)
    setSubmitted(true)
    setShowForm(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (submitted) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Resignation</h1>
        <div className="card">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <FileText className="text-green-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Resignation Submitted</h2>
            <p className="text-gray-600 mb-6">
              Your resignation request has been submitted. HR will review and process your request.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
              <div className="flex items-start space-x-3">
                <AlertCircle className="text-blue-600 mt-1" size={20} />
                <div className="text-left">
                  <p className="font-medium text-blue-900 mb-1">Next Steps</p>
                  <p className="text-sm text-blue-700">
                    You will receive an email confirmation and further instructions from HR regarding
                    the exit process, including clearance requirements and final pay details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Resignation</h1>

      {!showForm ? (
        <div className="card">
          <div className="text-center py-8">
            <FileText className="mx-auto text-gray-400 mb-4" size={48} />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Submit Resignation</h2>
            <p className="text-gray-600 mb-6">
              If you wish to resign, please fill out the resignation form below.
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Start Resignation Process
            </button>
          </div>
        </div>
      ) : (
        <div className="card max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">Resignation Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Resignation Date *</label>
              <input
                type="date"
                name="resignationDate"
                className="input-field"
                value={formData.resignationDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div>
              <label className="label">Last Working Day *</label>
              <input
                type="date"
                name="lastWorkingDay"
                className="input-field"
                value={formData.lastWorkingDay}
                onChange={handleChange}
                min={formData.resignationDate || new Date().toISOString().split('T')[0]}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Typically 30 days from resignation date (or as per company policy)
              </p>
            </div>

            <div>
              <label className="label">Reason for Resignation *</label>
              <select
                name="reason"
                className="input-field"
                value={formData.reason}
                onChange={handleChange}
                required
              >
                <option value="">Select Reason</option>
                <option value="Career Growth">Career Growth</option>
                <option value="Better Opportunity">Better Opportunity</option>
                <option value="Personal Reasons">Personal Reasons</option>
                <option value="Relocation">Relocation</option>
                <option value="Health Reasons">Health Reasons</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="text-yellow-600 mt-1" size={20} />
                <div className="text-sm text-yellow-800">
                  <p className="font-medium mb-1">Important Notice</p>
                  <p>
                    Submitting this form will initiate the offboarding process. Please ensure all
                    information is correct. You will be contacted by HR for the exit interview and
                    clearance process.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary flex-1">
                Submit Resignation
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default OffboardingPage

