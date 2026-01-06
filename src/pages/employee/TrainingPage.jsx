import { BookOpen, Clock, CheckCircle } from 'lucide-react'

const TrainingPage = () => {
  const trainings = [
    {
      id: 1,
      title: 'Leadership Development Program',
      description: 'Enhance your leadership skills and management capabilities',
      duration: '40 hours',
      status: 'Available',
      category: 'Management',
    },
    {
      id: 2,
      title: 'Advanced React Development',
      description: 'Master advanced React patterns and best practices',
      duration: '30 hours',
      status: 'In Progress',
      category: 'Technical',
    },
    {
      id: 3,
      title: 'Communication Skills Workshop',
      description: 'Improve your communication and presentation skills',
      duration: '16 hours',
      status: 'Completed',
      category: 'Soft Skills',
    },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Training & Development</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Available Courses</p>
              <p className="text-3xl font-bold text-gray-900">3</p>
            </div>
            <BookOpen className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-3xl font-bold text-gray-900">1</p>
            </div>
            <Clock className="text-yellow-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-3xl font-bold text-gray-900">1</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {trainings.map((training) => (
          <div key={training.id} className="card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-semibold mb-1">{training.title}</h3>
                <p className="text-sm text-gray-600">{training.description}</p>
              </div>
              <span className={`px-3 py-1 text-sm rounded ${
                training.status === 'Completed' ? 'bg-green-100 text-green-800' :
                training.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {training.status}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center space-x-1">
                  <BookOpen size={16} />
                  <span>{training.category}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock size={16} />
                  <span>{training.duration}</span>
                </span>
              </div>
              {training.status === 'Available' && (
                <button className="btn-primary">
                  Enroll Now
                </button>
              )}
              {training.status === 'In Progress' && (
                <button className="btn-secondary">
                  Continue Learning
                </button>
              )}
              {training.status === 'Completed' && (
                <button className="btn-secondary">
                  View Certificate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrainingPage

