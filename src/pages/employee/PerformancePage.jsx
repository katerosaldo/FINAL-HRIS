import { TrendingUp, Calendar, Target } from 'lucide-react'
import { mockEmployees } from '../../data/mockData'

const PerformancePage = () => {
  const employee = mockEmployees[0] || {}
  const performance = employee.performance || { rating: 4.5, lastReview: '2024-01-01' }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Performance</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Current Rating</p>
              <p className="text-3xl font-bold text-gray-900">
                {performance.rating}
                <span className="text-lg text-gray-500">/ 5.0</span>
              </p>
            </div>
            <TrendingUp className="text-primary-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Last Review</p>
              <p className="text-lg font-bold text-gray-900">
                {new Date(performance.lastReview).toLocaleDateString()}
              </p>
            </div>
            <Calendar className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Goals</p>
              <p className="text-3xl font-bold text-gray-900">3</p>
            </div>
            <Target className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Performance Metrics</h2>
          <div className="space-y-4">
            {[
              { label: 'Quality of Work', score: 4.5, max: 5 },
              { label: 'Productivity', score: 4.3, max: 5 },
              { label: 'Team Collaboration', score: 4.7, max: 5 },
              { label: 'Communication', score: 4.2, max: 5 },
              { label: 'Initiative', score: 4.6, max: 5 },
            ].map((metric, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{metric.label}</span>
                  <span className="text-sm text-gray-600">
                    {metric.score} / {metric.max}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${(metric.score / metric.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Performance History</h2>
          <div className="space-y-4">
            {[
              { period: 'Q4 2023', rating: 4.5 },
              { period: 'Q3 2023', rating: 4.3 },
              { period: 'Q2 2023', rating: 4.4 },
              { period: 'Q1 2023', rating: 4.2 },
            ].map((review, index) => (
              <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium">{review.period}</p>
                  <p className="text-sm text-gray-600">Performance Review</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">{review.rating}</p>
                  <p className="text-xs text-gray-500">/ 5.0</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformancePage

