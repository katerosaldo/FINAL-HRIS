import { useState } from 'react'
import { mockJobRequests, mockDepartments, mockJobLevels, mockLocations } from '../../data/mockData'

const JobRequestPage = () => {
  const [requests, setRequests] = useState(mockJobRequests)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    department: '',
    position: '',
    jobLevel: '',
    description: '',
    location: '',
    targetHireDate: '',
  })

  const generateRequestId = () => {
    const count = requests.length + 1
    return `JR-${String(count).padStart(3, '0')}`
  }

  const calculateOnboardingDate = (targetDate, months) => {
    const date = new Date(targetDate)
    date.setMonth(date.getMonth() + months)
    return date.toISOString().split('T')[0]
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newRequest = {
      id: generateRequestId(),
      ...formData,
      targetHireDate: formData.targetHireDate,
      actualOnboardingDate: calculateOnboardingDate(formData.targetHireDate, 3),
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0],
    }

    setRequests([...requests, newRequest])
    setFormData({
      department: '',
      position: '',
      jobLevel: '',
      description: '',
      location: '',
      targetHireDate: '',
    })
    setShowForm(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Job Request Management</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ New Job Request'}
        </button>
      </div>

      {/* Job Request Form */}
      {showForm && (
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">Create Job Request</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Requesting Department</label>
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
                <label className="label">Requesting Position</label>
                <input
                  type="text"
                  name="position"
                  className="input-field"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="e.g., Senior Software Engineer"
                  required
                />
              </div>

              <div>
                <label className="label">Job Level</label>
                <select
                  name="jobLevel"
                  className="input-field"
                  value={formData.jobLevel}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Job Level</option>
                  {mockJobLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Job Location</label>
                <select
                  name="location"
                  className="input-field"
                  value={formData.location}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Location</option>
                  {mockLocations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Target Hire Date</label>
                <select
                  name="targetHireDate"
                  className="input-field"
                  value={formData.targetHireDate}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Timeline</option>
                  <option value={new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}>
                    3 months
                  </option>
                  <option value={new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}>
                    6 months
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="label">Job Description</label>
              <textarea
                name="description"
                className="input-field"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter job description..."
                required
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Job Requests Table */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Job Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Request ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Department</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Position</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Job Level</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Location</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Target Hire Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Onboarding Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">{request.id}</td>
                  <td className="py-3 px-4">{request.department}</td>
                  <td className="py-3 px-4">{request.position}</td>
                  <td className="py-3 px-4">{request.jobLevel}</td>
                  <td className="py-3 px-4">{request.location}</td>
                  <td className="py-3 px-4">{request.targetHireDate}</td>
                  <td className="py-3 px-4">{request.actualOnboardingDate || 'N/A'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded ${
                      request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      request.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default JobRequestPage

