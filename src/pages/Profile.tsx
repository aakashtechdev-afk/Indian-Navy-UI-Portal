import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Calendar,
  Edit,
  Award,
  BookOpen,
  Target,
  Briefcase
} from 'lucide-react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false)
  const profile = {
    name: 'Commander Rajesh Sharma',
    rank: 'Commander',
    employeeId: 'NAV-2024-0892',
    email: 'cdr.sharma@navy.gov.in',
    phone: '+91-9876543210',
    department: 'Western Naval Command',
    location: 'Mumbai',
    dateOfCommission: '15 March 2015',
    specialization: 'Naval Operations',
    bloodGroup: 'O+',
    emergencyContact: '+91-9876543211'
  }

  const achievements = [
    { title: 'Operation Sankalp', year: '2023', description: 'Anti-piracy mission in Gulf of Aden' },
    { title: 'Fleet Review 2022', year: '2022', description: 'Participated in Presidential Fleet Review' },
    { title: 'Exercise Milan', year: '2021', description: 'Multinational naval exercise' }
  ]

  const training = [
    { course: 'Advanced Warfare Training', year: '2023', institution: 'INS Shivaji' },
    { course: 'Naval Command Course', year: '2021', institution: 'DNC' },
    { course: 'Submarine Warfare', year: '2019', institution: 'INS Satavahana' }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary">Profile</h1>
            <p className="text-text-secondary mt-1">Manage your personal information and settings</p>
          </div>

          {/* Profile Card */}
          <Card className="mb-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">{profile.name}</h2>
                  <p className="text-text-secondary">{profile.rank}</p>
                  <p className="text-sm text-text-muted mt-1">Employee ID: {profile.employeeId}</p>
                </div>
              </div>
              <Button 
                onClick={() => setIsEditing(!isEditing)}
                className="mt-4 md:mt-0"
              >
                <Edit className="w-4 h-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Email</p>
                    <p className="text-text-primary">{profile.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Phone</p>
                    <p className="text-text-primary">{profile.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Location</p>
                    <p className="text-text-primary">{profile.location}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Department</p>
                    <p className="text-text-primary">{profile.department}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Commissioned</p>
                    <p className="text-text-primary">{profile.dateOfCommission}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Specialization</p>
                    <p className="text-text-primary">{profile.specialization}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Blood Group</p>
                    <p className="text-text-primary">{profile.bloodGroup}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">Emergency Contact</p>
                    <p className="text-text-primary">{profile.emergencyContact}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Achievements */}
          <Card className="mb-6">
            <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="p-4 bg-background rounded-lg">
                  <h4 className="font-medium text-text-primary">{achievement.title}</h4>
                  <p className="text-sm text-text-secondary mt-1">{achievement.year}</p>
                  <p className="text-sm text-text-muted mt-2">{achievement.description}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Training */}
          <Card className="mb-6">
            <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Training & Certifications
            </h3>
            <div className="space-y-3">
              {training.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Target className="w-5 h-5 text-primary" />
                    <div>
                      <h4 className="font-medium text-text-primary">{item.course}</h4>
                      <p className="text-sm text-text-secondary">{item.institution}</p>
                    </div>
                  </div>
                  <span className="text-sm text-text-muted">{item.year}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Links */}
          <Card>
            <h3 className="text-xl font-semibold text-text-primary mb-4">Quick Links</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/personnel/leave">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Apply for Leave
                </Button>
              </Link>
              <Link to="/documents">
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  View Documents
                </Button>
              </Link>
              <Link to="/training">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Training Records
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
