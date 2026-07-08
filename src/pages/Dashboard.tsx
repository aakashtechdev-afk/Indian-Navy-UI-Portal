import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Settings,
  Calendar,
  Phone,
  Download,
  Upload,
  FileText,
  Users,
  Anchor,
  Target,
  Shield,
  BookOpen
} from 'lucide-react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { officers, news, downloads, events, missions } from '../data'

export default function Dashboard() {

  const dashboardStats = [
    { label: 'Total Personnel', value: 67000, icon: 'Users' },
    { label: 'Ships', value: 150, icon: 'Anchor' },
    { label: 'Aircraft', value: 250, icon: 'Plane' },
    { label: 'Submarines', value: 16, icon: 'Anchor' },
    { label: 'Active Missions', value: 12, icon: 'Target' },
    { label: 'Pending Requests', value: 45, icon: 'FileText' },
    { label: 'Documents', value: 1234, icon: 'FileText' },
    { label: 'Training Sessions', value: 89, icon: 'BookOpen' }
  ]

  const quickActions = [
    { icon: 'Upload', label: 'Upload Document', path: '/documents/upload' },
    { icon: 'FileText', label: 'Create Report', path: '/reports/create' },
    { icon: 'Anchor', label: 'View Fleet', path: '/fleet/ships' },
    { icon: 'Users', label: 'Personnel', path: '/personnel' },
    { icon: 'BookOpen', label: 'Training', path: '/training' },
    { icon: 'FileText', label: 'Circular', path: '/circulars' },
    { icon: 'Calendar', label: 'Attendance', path: '/personnel/attendance' },
    { icon: 'Calendar', label: 'Leave', path: '/personnel/leave' },
    { icon: 'Phone', label: 'Emergency Contacts', path: '/contact' },
    { icon: 'Download', label: 'Downloads', path: '/downloads' }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6">
          {/* Hero Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="mb-6 p-0 overflow-hidden">
              <div className="relative h-64 md:h-80">
                <img
                  src="https://indiannavy.nic.in/content/images/ins-vikrant.jpg"
                  alt="Indian Navy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent flex items-center">
                  <div className="p-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      Welcome, Commander
                    </h1>
                    <p className="text-lg text-white/90">
                      Indian Navy Digital Portal - Dashboard
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {dashboardStats.slice(0, 4).map((stat, index) => (
                <StatCard key={index} {...stat} />
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="mb-6">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => (
                  <Link key={index} to={action.path}>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      {(action.icon as any) === 'Upload' && <Upload className="w-4 h-4" />}
                      {(action.icon as any) === 'FileText' && <FileText className="w-4 h-4" />}
                      {(action.icon as any) === 'Anchor' && <Anchor className="w-4 h-4" />}
                      {(action.icon as any) === 'Users' && <Users className="w-4 h-4" />}
                      {(action.icon as any) === 'BookOpen' && <BookOpen className="w-4 h-4" />}
                      {(action.icon as any) === 'Calendar' && <Calendar className="w-4 h-4" />}
                      {(action.icon as any) === 'Phone' && <Phone className="w-4 h-4" />}
                      {(action.icon as any) === 'Download' && <Download className="w-4 h-4" />}
                      {action.label}
                    </Button>
                  </Link>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* More Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {dashboardStats.slice(4).map((stat, index) => (
                <StatCard key={index} {...stat} />
              ))}
            </div>
          </motion.div>

          {/* Featured Officers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-text-primary">Featured Officers</h2>
                <Link to="/personnel" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {officers.slice(0, 3).map((officer) => (
                  <Link key={officer.id} to="/personnel">
                    <div className="flex items-center space-x-4 p-4 bg-background rounded-lg hover:bg-primary/5 transition-colors cursor-pointer">
                      <img
                        src={officer.image}
                        alt={officer.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-text-primary">{officer.name}</h3>
                        <p className="text-sm text-text-secondary">{officer.rank}</p>
                        <p className="text-xs text-text-muted">{officer.department}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Latest News & Quick Downloads */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-text-primary">Latest News</h2>
                  <Link to="/media" className="text-sm text-primary hover:underline">View All</Link>
                </div>
                <div className="space-y-4">
                  {news.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-start space-x-3">
                      <div className="flex-1">
                        <h3 className="font-medium text-text-primary text-sm">{item.title}</h3>
                        <p className="text-xs text-text-secondary mt-1">{item.category}</p>
                        <p className="text-xs text-text-muted mt-1">{item.date}</p>
                      </div>
                      {item.isBreaking && (
                        <span className="px-2 py-1 text-xs bg-danger text-white rounded">Breaking</span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-text-primary">Quick Downloads</h2>
                  <Link to="/documents" className="text-sm text-primary hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {downloads.slice(0, 6).map((item) => (
                    <Link key={item.id} to="/documents">
                      <div className="flex items-center space-x-3 p-3 bg-background rounded-lg hover:bg-primary/5 transition-colors cursor-pointer">
                        <Download className="w-5 h-5 text-primary" />
                        <div className="flex-1">
                          <h3 className="font-medium text-text-primary text-sm">{item.title}</h3>
                          <p className="text-xs text-text-muted">{item.size}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>

          {/* Upcoming Events & Missions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-text-primary">Upcoming Events</h2>
                  <Link to="/training" className="text-sm text-primary hover:underline">View All</Link>
                </div>
                <div className="space-y-4">
                  {events.slice(0, 3).map((event) => (
                    <Link key={event.id} to="/training">
                      <div className="flex items-center space-x-3 hover:bg-primary/5 p-2 rounded cursor-pointer">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-text-primary text-sm">{event.title}</h3>
                          <p className="text-xs text-text-secondary">{event.date} | {event.location}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-text-primary">Active Missions</h2>
                  <Link to="/operations" className="text-sm text-primary hover:underline">View All</Link>
                </div>
                <div className="space-y-4">
                  {missions.filter(m => m.status === 'ongoing').slice(0, 3).map((mission) => (
                    <Link key={mission.id} to="/operations">
                      <div className="flex items-center space-x-3 hover:bg-primary/5 p-2 rounded cursor-pointer">
                        <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-success" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-text-primary text-sm">{mission.name}</h3>
                          <p className="text-xs text-text-secondary">{mission.type} | {mission.location}</p>
                        </div>
                        <span className="px-2 py-1 text-xs bg-success text-white rounded">Active</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>



          {/* Emergency Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Card>
              <h2 className="text-lg font-semibold text-text-primary mb-4">Emergency Contacts</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-danger/5 rounded-lg">
                  <Phone className="w-6 h-6 text-danger" />
                  <div>
                    <h3 className="font-medium text-text-primary">Command Center</h3>
                    <p className="text-sm text-text-secondary">1800-XXX-XXXX</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-warning/5 rounded-lg">
                  <Shield className="w-6 h-6 text-warning" />
                  <div>
                    <h3 className="font-medium text-text-primary">Medical Emergency</h3>
                    <p className="text-sm text-text-secondary">1800-XXX-XXXX</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-primary/5 rounded-lg">
                  <Settings className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-medium text-text-primary">Technical Support</h3>
                    <p className="text-sm text-text-secondary">1800-XXX-XXXX</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        <Footer />
      </main>
    </div>
  )
}
