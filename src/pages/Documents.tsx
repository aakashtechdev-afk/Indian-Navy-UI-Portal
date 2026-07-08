import { Folder, FileText, Search, Download, Filter } from 'lucide-react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { circulars, downloads } from '../data'

export default function Documents() {
  const categories = ['All', 'Circulars', 'Orders', 'Policies', 'Manuals', 'Forms']

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary">Documents</h1>
            <p className="text-text-secondary mt-1">Access circulars, orders, policies, and other documents</p>
          </div>

          <Card className="mb-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 flex-1">
                <Search className="w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="flex-1 px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === 'All' ? 'primary' : 'outline'}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Recent Circulars
              </h3>
              <div className="space-y-3">
                {circulars.slice(0, 5).map((circular) => (
                  <div key={circular.id} className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-primary/5 cursor-pointer">
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary text-sm">{circular.title}</h4>
                      <p className="text-xs text-text-secondary mt-1">{circular.number}</p>
                      <p className="text-xs text-text-muted">{circular.date}</p>
                    </div>
                    <Download className="w-4 h-4 text-primary" />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
                <Folder className="w-5 h-5 mr-2" />
                Quick Downloads
              </h3>
              <div className="space-y-3">
                {downloads.map((download) => (
                  <div key={download.id} className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-primary/5 cursor-pointer">
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary text-sm">{download.title}</h4>
                      <p className="text-xs text-text-muted mt-1">{download.size}</p>
                    </div>
                    <Download className="w-4 h-4 text-primary" />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <h3 className="text-xl font-semibold text-text-primary mb-4">Document Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Circulars', 'Orders', 'Policies', 'Manuals', 'Forms', 'Instructions', 'Notices', 'Archives'].map((category) => (
                <Button key={category} variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Folder className="w-6 h-6 mb-2" />
                  <span className="text-sm">{category}</span>
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
