import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LogOut, Menu, X, User, Bell } from 'lucide-react'
import { useState } from 'react'

const Layout = ({ children, title, navItems = [] }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Map nav items to icons
  const getNavIcon = (label) => {
    const iconMap = {
      'Dashboard': 'LayoutDashboard',
      'Job Request': 'Briefcase',
      'Applicant Screening': 'Users',
      'Interview Management': 'Calendar',
      'Onboarding Approval': 'UserCheck',
      'Employee List': 'Users',
      'Attendance Overview': 'Clock',
      'Offboarding': 'LogOut',
      'Job Listings': 'Briefcase',
      'Apply Now': 'FileText',
      'Application Status': 'CheckCircle',
      'My Profile': 'User',
      'Attendance': 'Clock',
      'Payroll': 'DollarSign',
      'Training': 'BookOpen',
      'Performance': 'TrendingUp',
      'Resignation': 'FileX',
    }
    return iconMap[label] || 'Circle'
  }

  return (
    <div className="min-h-screen">
      {/* Modern Sticky Navbar with Glassmorphism */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                    HRIS
                  </h1>
                  <p className="text-xs text-slate-500 hidden sm:block">{title}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-slate-50 rounded-xl border border-slate-200">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                  <User className="text-white" size={16} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user?.role?.replace('_', ' ')}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 font-medium"
              >
                <LogOut size={18} />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Enhanced Sidebar */}
        {navItems.length > 0 && (
          <>
            <aside className="hidden md:block w-72 bg-white/60 backdrop-blur-sm min-h-[calc(100vh-4rem)] border-r border-slate-200/50 shadow-sm">
              <nav className="p-4">
                <ul className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = location.pathname === item.path || 
                                    (item.path !== '/admin' && location.pathname.startsWith(item.path))
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          className={`nav-link ${isActive ? 'nav-link-active' : 'text-slate-600'}`}
                        >
                          <span className="flex-1">{item.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </aside>

            {/* Enhanced Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden fixed top-20 right-4 z-50 p-3 bg-white/90 backdrop-blur-xl rounded-xl shadow-lg border border-slate-200/50"
            >
              {mobileMenuOpen ? <X size={24} className="text-slate-700" /> : <Menu size={24} className="text-slate-700" />}
            </button>

            {/* Enhanced Mobile Menu with Slide Animation */}
            {mobileMenuOpen && (
              <>
                <div 
                  className="md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
                  onClick={() => setMobileMenuOpen(false)}
                />
                <div className="md:hidden fixed inset-y-0 right-0 z-40 w-64 bg-white/95 backdrop-blur-xl shadow-2xl border-l border-slate-200 animate-slide-up">
                  <div className="p-6 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">H</span>
                      </div>
                      <div>
                        <h2 className="font-bold text-slate-900">HRIS</h2>
                        <p className="text-xs text-slate-500">{title}</p>
                      </div>
                    </div>
                  </div>
                  <nav className="p-4">
                    <ul className="space-y-2">
                      {navItems.map((item) => {
                        const isActive = location.pathname === item.path
                        return (
                          <li key={item.path}>
                            <Link
                              to={item.path}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`nav-link ${isActive ? 'nav-link-active' : 'text-slate-600'}`}
                            >
                              <span className="flex-1">{item.label}</span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>
                </div>
              </>
            )}
          </>
        )}

        {/* Main Content with Better Spacing */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout

