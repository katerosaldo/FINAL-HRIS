import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import AdminDashboard from './pages/admin/AdminDashboard'
import ApplicantPortal from './pages/applicant/ApplicantPortal'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />
  }

  return children
}

// Main App Routes
const AppRoutes = () => {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRoles={['ceo', 'coo', 'hr_director', 'hr_manager', 'hr_officer', 'hr_analyst', 'dept_manager', 'supervisor']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      
      {/* Applicant Routes */}
      <Route
        path="/applicant/*"
        element={
          <ProtectedRoute allowedRoles={['applicant']}>
            <ApplicantPortal />
          </ProtectedRoute>
        }
      />
      
      {/* Employee Routes */}
      <Route
        path="/employee/*"
        element={
          <ProtectedRoute allowedRoles={['employee']}>
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />
      
      {/* Default redirect based on role */}
      <Route
        path="/"
        element={
          user ? (
            user.role === 'applicant' ? (
              <Navigate to="/applicant" replace />
            ) : user.role === 'employee' ? (
              <Navigate to="/employee" replace />
            ) : (
              <Navigate to="/admin" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}

export default App

