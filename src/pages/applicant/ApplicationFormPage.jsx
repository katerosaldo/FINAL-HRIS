import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProgressBar from '../../components/shared/ProgressBar'
import { mockJobListings, mockDepartments, mockEmploymentTypes } from '../../data/mockData'
import { CheckCircle, Mail } from 'lucide-react'

const ApplicationFormPage = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    position: '',
    department: '',
    employmentType: '',
    startDate: '',
    address: '',
    contactNumber: '',
    resume: null,
    validId: null,
  })

  const steps = ['Basic Information', 'Personal Details', 'Review & Submit']

  useEffect(() => {
    if (jobId) {
      const job = mockJobListings.find(j => j.id === jobId)
      if (job) {
        setFormData(prev => ({
          ...prev,
          position: job.title,
          department: job.department,
        }))
      }
    }
  }, [jobId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleFileChange = (e) => {
    const { name, files } = e.target
    setFormData({
      ...formData,
      [name]: files[0]?.name || null,
    })
  }

  const validateStep = (step) => {
    if (step === 1) {
      return formData.fullName && formData.email && formData.position &&
             formData.department && formData.employmentType && formData.startDate
    }
    if (step === 2) {
      return formData.address && formData.contactNumber && formData.resume && formData.validId
    }
    return true
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    setCurrentStep(currentStep - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock submission
    console.log('Application submitted:', formData)
    setSubmitted(true)
    
    // In a real app, this would save to localStorage or send to API
    localStorage.setItem('application_data', JSON.stringify(formData))
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="text-green-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your interest. We have received your application.
            </p>
          </div>

          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Mail className="text-primary-600 mt-1" size={20} />
              <div className="text-left">
                <p className="font-medium text-primary-900 mb-1">Email Verification</p>
                <p className="text-sm text-primary-700">
                  Please check your email ({formData.email}) to verify your application.
                  We will review your application and get back to you soon.
                </p>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/applicant')}
              className="btn-secondary flex-1"
            >
              Browse More Jobs
            </button>
            <button
              onClick={() => navigate('/applicant/status')}
              className="btn-primary flex-1"
            >
              Check Status
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Job Application Form</h1>

      <div className="card mb-6">
        <ProgressBar steps={steps} currentStep={currentStep} />
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <div className="card space-y-4">
            <h2 className="text-xl font-semibold mb-4">Step 1: Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  className="input-field"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  className="input-field"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label">Position *</label>
                <input
                  type="text"
                  name="position"
                  className="input-field"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="label">Department *</label>
                <select
                  name="department"
                  className="input-field"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  {mockDepartments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Employment Type *</label>
                <select
                  name="employmentType"
                  className="input-field"
                  value={formData.employmentType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  {mockEmploymentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Preferred Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  className="input-field"
                  value={formData.startDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary"
                disabled={!validateStep(1)}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Personal Details */}
        {currentStep === 2 && (
          <div className="card space-y-4">
            <h2 className="text-xl font-semibold mb-4">Step 2: Personal Details</h2>
            
            <div>
              <label className="label">Address *</label>
              <textarea
                name="address"
                className="input-field"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="label">Contact Number *</label>
              <input
                type="tel"
                name="contactNumber"
                className="input-field"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="+63 XXX XXX XXXX"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Upload Resume *</label>
                <input
                  type="file"
                  name="resume"
                  className="input-field"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required
                />
                {formData.resume && (
                  <p className="text-sm text-green-600 mt-1">✓ {formData.resume}</p>
                )}
              </div>

              <div>
                <label className="label">Upload Valid ID *</label>
                <input
                  type="file"
                  name="validId"
                  className="input-field"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  required
                />
                {formData.validId && (
                  <p className="text-sm text-green-600 mt-1">✓ {formData.validId}</p>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="btn-secondary"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary"
                disabled={!validateStep(2)}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Submit */}
        {currentStep === 3 && (
          <div className="card space-y-4">
            <h2 className="text-xl font-semibold mb-4">Step 3: Review & Submit</h2>
            
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold mb-3">Basic Information</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Full Name:</span>
                    <p className="font-medium">{formData.fullName}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <p className="font-medium">{formData.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Position:</span>
                    <p className="font-medium">{formData.position}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Department:</span>
                    <p className="font-medium">{formData.department}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Employment Type:</span>
                    <p className="font-medium">{formData.employmentType}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Start Date:</span>
                    <p className="font-medium">{formData.startDate}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold mb-3">Personal Details</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-600">Address:</span>
                    <p className="font-medium">{formData.address}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Contact Number:</span>
                    <p className="font-medium">{formData.contactNumber}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Resume:</span>
                    <p className="font-medium">{formData.resume || 'Not uploaded'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Valid ID:</span>
                    <p className="font-medium">{formData.validId || 'Not uploaded'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="btn-secondary"
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                Submit Application
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}

export default ApplicationFormPage

