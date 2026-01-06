import { Link } from 'react-router-dom'
import { mockJobListings } from '../../data/mockData'
import { MapPin, Briefcase, Calendar } from 'lucide-react'

const JobListingsPage = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Positions</h1>
        <p className="text-gray-600">Browse and apply for open positions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockJobListings.filter(job => job.status === 'Open').map((job) => (
          <div key={job.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
              <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                {job.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Briefcase size={16} className="mr-2" />
                {job.department}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin size={16} className="mr-2" />
                {job.location}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar size={16} className="mr-2" />
                Posted: {new Date(job.postedDate).toLocaleDateString()}
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-4 line-clamp-3">{job.description}</p>

            <div className="mb-4">
              <p className="text-xs font-medium text-gray-600 mb-2">Requirements:</p>
              <ul className="text-xs text-gray-600 space-y-1">
                {job.requirements.slice(0, 3).map((req, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/applicant/apply/${job.id}`}
              className="btn-primary w-full text-center block"
            >
              Apply Now
            </Link>
          </div>
        ))}
      </div>

      {mockJobListings.filter(job => job.status === 'Open').length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-500">No open positions available at the moment.</p>
        </div>
      )}
    </div>
  )
}

export default JobListingsPage

