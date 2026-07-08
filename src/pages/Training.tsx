import { BookOpen, Calendar, MapPin, Users } from 'lucide-react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { events } from '../data'

export default function Training() {
  const courses = [
    { title: 'Advanced Warfare Training', duration: '4 weeks', startDate: '2024-04-15', location: 'INS Shivaji', status: 'Upcoming' },
    { title: 'Naval Command Course', duration: '8 weeks', startDate: '2024-05-01', location: 'DNC', status: 'Upcoming' },
    { title: 'Submarine Warfare', duration: '6 weeks', startDate: '2024-03-20', location: 'INS Satavahana', status: 'In Progress' },
    { title: 'Fleet Operations', duration: '3 weeks', startDate: '2024-02-15', location: 'Western Command', status: 'Completed' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary">Training & Development</h1>
            <p className="text-text-secondary mt-1">Manage training programs and certifications</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Active Courses
              </h3>
              <div className="space-y-4">
                {courses.filter(c => c.status === 'In Progress').map((course, index) => (
                  <div key={index} className="p-4 bg-background rounded-lg">
                    <h4 className="font-medium text-text-primary">{course.title}</h4>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {course.duration}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {course.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Upcoming Training
              </h3>
              <div className="space-y-4">
                {courses.filter(c => c.status === 'Upcoming').map((course, index) => (
                  <div key={index} className="p-4 bg-background rounded-lg">
                    <h4 className="font-medium text-text-primary">{course.title}</h4>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {course.startDate}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {course.location}
                      </span>
                    </div>
                    <Button variant="outline" size="sm" className="mt-3">
                      Enroll Now
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Training Events
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map((event) => (
                <div key={event.id} className="p-4 bg-background rounded-lg">
                  <h4 className="font-medium text-text-primary">{event.title}</h4>
                  <p className="text-sm text-text-secondary mt-1">{event.type}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-text-muted">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {event.date}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {event.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
