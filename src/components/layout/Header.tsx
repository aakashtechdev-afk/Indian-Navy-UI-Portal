import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { 
  Menu, 
  X, 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut,
  ChevronDown,
  Shield,
  ChevronRight
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { menuItems } from '../../data'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getIcon = (iconName: string) => {
    const Icon = (Icons as any)[iconName]
    return Icon ? <Icon className="w-4 h-4" /> : null
  }

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary">Indian Navy</h1>
              <p className="text-xs text-text-secondary">Digital Portal</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          {!isAuthenticated ? (
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="px-3 py-2 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          ) : (
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.slice(0, 6).map((item: any) => (
                <div 
                  key={item.id} 
                  className="relative group"
                >
                  {item.children ? (
                    <div className="group/dropdown">
                      <div className="flex items-center space-x-1 px-3 py-2 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 rounded-md transition-colors cursor-pointer">
                        <span>{item.label}</span>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                      <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-200 z-50">
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="w-56 bg-white rounded-lg shadow-medium border border-border py-2"
                        >
                          {item.children.map((child: any) => (
                            <Link
                              key={child.id}
                              to={child.path || '#'}
                              className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-primary/5 hover:text-primary"
                            >
                              {getIcon(child.icon)}
                              <span>{child.label}</span>
                              <ChevronRight className="w-3 h-3 ml-auto" />
                            </Link>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.path || '#'}
                      className="px-3 py-2 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 rounded-md transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          )}

          {/* Right Side */}
          <div className="flex items-center space-x-2">
            {isAuthenticated ? (
              <>
                {/* Search */}
                <button className="p-2 hover:bg-primary/5 rounded-md transition-colors">
                  <Search className="w-5 h-5 text-text-secondary" />
                </button>

                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                    className="p-2 hover:bg-primary/5 rounded-md transition-colors relative"
                  >
                    <Bell className="w-5 h-5 text-text-secondary" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
                  </button>

                  {isNotificationOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-medium border border-border py-2"
                    >
                      <div className="px-4 py-2 border-b border-border">
                        <h3 className="font-semibold text-text-primary">Notifications</h3>
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        <div className="px-4 py-3 hover:bg-primary/5 cursor-pointer">
                          <p className="text-sm font-medium text-text-primary">New Circular Posted</p>
                          <p className="text-xs text-text-secondary mt-1">Annual Promotion Board 2024</p>
                          <p className="text-xs text-text-muted mt-1">2 hours ago</p>
                        </div>
                        <div className="px-4 py-3 hover:bg-primary/5 cursor-pointer">
                          <p className="text-sm font-medium text-text-primary">Leave Approved</p>
                          <p className="text-xs text-text-secondary mt-1">Your leave request has been approved</p>
                          <p className="text-xs text-text-muted mt-1">5 hours ago</p>
                        </div>
                        <div className="px-4 py-3 hover:bg-primary/5 cursor-pointer">
                          <p className="text-sm font-medium text-text-primary">Training Reminder</p>
                          <p className="text-xs text-text-secondary mt-1">Advanced Warfare Training starts tomorrow</p>
                          <p className="text-xs text-text-muted mt-1">1 day ago</p>
                        </div>
                      </div>
                      <div className="px-4 py-2 border-t border-border">
                        <button className="text-sm text-primary hover:underline">View All Notifications</button>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 p-2 hover:bg-primary/5 rounded-md transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <ChevronDown className="w-4 h-4 text-text-secondary" />
                  </button>

                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-medium border border-border py-2"
                    >
                      <Link
                        to="/profile"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-primary/5 hover:text-primary"
                      >
                        <User className="w-4 h-4" />
                        <span>Profile</span>
                      </Link>
                      <Link
                        to="/settings"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-primary/5 hover:text-primary"
                      >
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </Link>
                      <hr className="my-2 border-border" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-danger hover:bg-danger/5 w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </motion.div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-md transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-md transition-colors"
                >
                  Register
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-primary/5 rounded-md transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-text-secondary" />
              ) : (
                <Menu className="w-6 h-6 text-text-secondary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="lg:hidden py-4 border-t border-border"
          >
            <nav className="flex flex-col space-y-1">
              {(!isAuthenticated ? navItems : menuItems).map((item: any) => (
                <div key={item.id || item.path}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                        className="w-full flex items-center justify-between px-4 py-2 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 rounded-md transition-colors"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {openDropdown === item.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pl-4 space-y-1"
                        >
                          {item.children.map((child: any) => (
                            <Link
                              key={child.id}
                              to={child.path || '#'}
                              className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-primary/5 hover:text-primary"
                              onClick={() => {
                                setOpenDropdown(null)
                                setIsMenuOpen(false)
                              }}
                            >
                              {getIcon(child.icon)}
                              <span>{child.label}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path || '#'}
                      className="px-4 py-2 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 rounded-md transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}
