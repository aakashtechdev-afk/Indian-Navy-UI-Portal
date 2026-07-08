import { Link } from 'react-router-dom'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Instagram,
  Mail,
  Phone,
  MapPin,
  Shield
} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Indian Navy</h3>
                <p className="text-xs text-white/70">Digital Portal</p>
              </div>
            </div>
            <p className="text-sm text-white/80 mb-4">
              Serving the Nation with Honour, Courage & Commitment. The official digital portal of the Indian Navy.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-white/80 hover:text-white transition-colors">
                  About Indian Navy
                </Link>
              </li>
              <li>
                <Link to="/organization" className="text-sm text-white/80 hover:text-white transition-colors">
                  Organization
                </Link>
              </li>
              <li>
                <Link to="/leadership" className="text-sm text-white/80 hover:text-white transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/operations" className="text-sm text-white/80 hover:text-white transition-colors">
                  Operations
                </Link>
              </li>
              <li>
                <Link to="/recruitment" className="text-sm text-white/80 hover:text-white transition-colors">
                  Recruitment
                </Link>
              </li>
            </ul>
          </div>

          {/* Downloads */}
          <div>
            <h4 className="text-base font-semibold mb-4">Downloads</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/downloads/forms" className="text-sm text-white/80 hover:text-white transition-colors">
                  Forms
                </Link>
              </li>
              <li>
                <Link to="/downloads/policies" className="text-sm text-white/80 hover:text-white transition-colors">
                  Policies
                </Link>
              </li>
              <li>
                <Link to="/downloads/manuals" className="text-sm text-white/80 hover:text-white transition-colors">
                  Manuals
                </Link>
              </li>
              <li>
                <Link to="/downloads/circulars" className="text-sm text-white/80 hover:text-white transition-colors">
                  Circulars
                </Link>
              </li>
              <li>
                <Link to="/downloads/archives" className="text-sm text-white/80 hover:text-white transition-colors">
                  Archives
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-base font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-white/70 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">
                  Integrated Headquarters of Ministry of Defence (Navy)<br />
                  New Delhi - 110011
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-white/70 flex-shrink-0" />
                <span className="text-sm text-white/80">+91-11-23012345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-white/70 flex-shrink-0" />
                <span className="text-sm text-white/80">contact@navy.gov.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-white/70">
              © 2024 Indian Navy. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/privacy" className="text-sm text-white/70 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-white/70 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/rti" className="text-sm text-white/70 hover:text-white transition-colors">
                RTI
              </Link>
              <Link to="/accessibility" className="text-sm text-white/70 hover:text-white transition-colors">
                Accessibility
              </Link>
              <Link to="/helpline" className="text-sm text-white/70 hover:text-white transition-colors">
                Helpline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
