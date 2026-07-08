import { Search, Filter } from 'lucide-react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { officers } from '../data'

export default function Personnel() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary">Personnel Directory</h1>
            <p className="text-text-secondary mt-1">Manage and view naval personnel information</p>
          </div>

          <Card className="mb-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 flex-1">
                <Search className="w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search personnel by name, rank, or department..."
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </Card>

          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {officers.map((officer) => (
                <div key={officer.id} className="p-4 bg-background rounded-lg hover:bg-primary/5 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={officer.image}
                      alt={officer.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-text-primary">{officer.name}</h3>
                      <p className="text-sm text-text-secondary">{officer.rank}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="text-text-secondary">
                      <span className="text-text-muted">Department:</span> {officer.department}
                    </p>
                    <p className="text-text-secondary">
                      <span className="text-text-muted">Designation:</span> {officer.designation}
                    </p>
                    <p className="text-text-secondary">
                      <span className="text-text-muted">Contact:</span> {officer.contact}
                    </p>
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
