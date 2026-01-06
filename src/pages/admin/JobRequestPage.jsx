import { useState, useMemo } from 'react'
import {
  mockJobRequests,
  mockDepartments,
  mockJobLevels,
  mockLocations,
} from '../../data/mockData'
import { PlusCircle, Edit2, Trash2, Briefcase } from 'lucide-react'
import SearchFilterBar from '../../components/shared/SearchFilterBar'
import ConfirmDialog from '../../components/shared/ConfirmDialog'

const JobRequestPage = () => {
  const [requests, setRequests] = useState(mockJobRequests)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [requestToDelete, setRequestToDelete] = useState(null)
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

    const base = {
      ...formData,
      targetHireDate: formData.targetHireDate,
      actualOnboardingDate: calculateOnboardingDate(formData.targetHireDate, 3),
    }

    if (editingId) {
      // Edit existing
      setRequests((prev) =>
        prev.map((req) =>
          req.id === editingId ? { ...req, ...base } : req
        )
      )
    } else {
      // Create new
      const newRequest = {
        id: generateRequestId(),
        ...base,
        status: 'Pending',
        createdAt: new Date().toISOString().split('T')[0],
      }
      setRequests((prev) => [...prev, newRequest])
    }

    setFormData({
      department: '',
      position: '',
      jobLevel: '',
      description: '',
      location: '',
      targetHireDate: '',
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleEdit = (request) => {
    setFormData({
      department: request.department,
      position: request.position,
      jobLevel: request.jobLevel,
      description: request.description,
      location: request.location,
      targetHireDate: request.targetHireDate,
    })
    setEditingId(request.id)
    setShowForm(true)
  }

  const handleDelete = () => {
    if (!requestToDelete) return
    setRequests((prev) => prev.filter((r) => r.id !== requestToDelete.id))
    setRequestToDelete(null)
  }

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      const matchesSearch =
        !searchText ||
        req.position.toLowerCase().includes(searchText.toLowerCase()) ||
        req.department.toLowerCase().includes(searchText.toLowerCase()) ||
        req.id.toLowerCase().includes(searchText.toLowerCase())

      const matchesStatus =
        statusFilter === 'all' || req.status === statusFilter

      const matchesDept =
        departmentFilter === 'all' || req.department === departmentFilter

      return matchesSearch && matchesStatus && matchesDept
    })
  }, [requests, searchText, statusFilter, departmentFilter])

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
            <Briefcase className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-1">
              Job Request Management
            </h1>
            <p className="text-slate-500 font-medium">
              Create, review, and track headcount requests across departments.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setEditingId(null)
            setFormData({
              department: '',
              position: '',
              jobLevel: '',
              description: '',
              location: '',
              targetHireDate: '',
            })
            setShowForm(!showForm)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusCircle size={18} />
          <span>{showForm ? 'Cancel' : 'New Job Request'}</span>
        </button>
      </div>

      {/* Job Request Form */}
      {showForm && (
        <div className="card-premium mb-6 animate-slide-up">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            {editingId ? 'Edit Job Request' : 'Create Job Request'}
          </h2>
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
      <div className="card-premium">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Job Requests</h2>
          <p className="text-sm text-slate-500 font-medium bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
            {filteredRequests.length} of {requests.length} requests
          </p>
        </div>

        {/* Search & Filters */}
        <SearchFilterBar
          searchPlaceholder="Search by ID, position, or department..."
          searchValue={searchText}
          onSearchChange={setSearchText}
        >
          <select
            className="input-field w-40"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select
            className="input-field w-40"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="all">All Departments</option>
            {mockDepartments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </SearchFilterBar>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Department</th>
                <th>Position</th>
                <th>Job Level</th>
                <th>Location</th>
                <th>Target Hire Date</th>
                <th>Onboarding Date</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id} className="table-row">
                  <td className="font-semibold text-slate-900">{request.id}</td>
                  <td>{request.department}</td>
                  <td className="font-medium text-slate-900">{request.position}</td>
                  <td>{request.jobLevel}</td>
                  <td>{request.location}</td>
                  <td>{request.targetHireDate}</td>
                  <td>{request.actualOnboardingDate || 'N/A'}</td>
                  <td>
                    <span
                      className={`badge ${
                        request.status === 'Approved'
                          ? 'badge-success'
                          : request.status === 'Rejected'
                          ? 'badge-danger'
                          : 'badge-warning'
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <div className="inline-flex space-x-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(request)}
                        className="btn-secondary flex items-center space-x-1 text-xs px-3 py-1.5"
                      >
                        <Edit2 size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRequestToDelete(request)}
                        className="btn-danger flex items-center space-x-1 text-xs px-3 py-1.5"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredRequests.length === 0 && (
                <tr>
                  <td
                    className="py-12 text-center text-slate-500 text-sm"
                    colSpan={9}
                  >
                    <div className="flex flex-col items-center">
                      <Briefcase className="text-slate-300 mb-2" size={48} />
                      <p className="font-medium">No job requests match your criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={!!requestToDelete}
        title="Delete Job Request"
        message={
          requestToDelete
            ? `Are you sure you want to delete job request ${requestToDelete.id} (${requestToDelete.position})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setRequestToDelete(null)}
      />
    </div>
  )
}

export default JobRequestPage

