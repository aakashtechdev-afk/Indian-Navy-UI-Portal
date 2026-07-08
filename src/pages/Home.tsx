import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Anchor,
  Users,
  BookOpen,
  FileText,
  MapPin,
  Phone,
  Mail,
  Compass,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroCarousel from "../components/ui/HeroCarousel";
import StatCard from "../components/ui/StatCard";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Accordion from "../components/ui/Accordion";

const heroSlides = [
  {
    image: "https://indiannavy.nic.in/content/images/ins-vikramaditya.jpg",
    title: "Welcome to Indian Navy Digital Portal",
    subtitle: "Serving the Nation with Honour, Courage & Commitment",
  },
  {
    image: "https://indiannavy.nic.in/content/images/ins-vikrant.jpg",
    title: "Modern Fleet",
    subtitle: "State-of-the-art Naval Assets Defending Our Seas",
  },
  {
    image: "https://indiannavy.nic.in/content/images/naval-academy.jpg",
    title: "Training Excellence",
    subtitle: "World-Class Training for Our Brave Personnel",
  },
];

const stats = [
  { label: "Personnel", value: 67000, icon: "Users" },
  { label: "Ships", value: 150, icon: "Anchor" },
  { label: "Aircraft", value: 250, icon: "Plane" },
  { label: "Submarines", value: 16, icon: "Anchor" },
  { label: "Commands", value: 5, icon: "MapPin" },
  { label: "Training Establishments", value: 45, icon: "BookOpen" },
];

const services = [
  {
    icon: "Users",
    title: "Personnel Management",
    description:
      "Comprehensive personnel management system for officers and sailors",
  },
  {
    icon: "Compass",
    title: "Operations Management",
    description: "Track and manage naval operations and missions",
  },
  {
    icon: "GraduationCap",
    title: "Training Management",
    description: "Training programs and certification tracking",
  },
  {
    icon: "UserPlus",
    title: "Recruitment",
    description: "Recruitment processes and candidate management",
  },
  {
    icon: "Folder",
    title: "Documents",
    description: "Centralized document management system",
  },
  {
    icon: "Anchor",
    title: "Fleet Management",
    description: "Complete fleet inventory and status tracking",
  },
  {
    icon: "Shield",
    title: "Maritime Security",
    description: "Maritime security operations and surveillance",
  },
  {
    icon: "MessageSquare",
    title: "Communication",
    description: "Internal communication and messaging system",
  },
  {
    icon: "Building2",
    title: "Administration",
    description: "Administrative tasks and workflow management",
  },
  {
    icon: "Eye",
    title: "Intelligence",
    description: "Intelligence gathering and analysis tools",
  },
  {
    icon: "Package",
    title: "Logistics",
    description: "Supply chain and logistics management",
  },
  {
    icon: "Laptop",
    title: "Digital Services",
    description: "Online services and digital workflows",
  },
];

const commands = [
  {
    name: "Western Naval Command",
    location: "Mumbai",
    description: "Responsible for naval operations in the Arabian Sea",
  },
  {
    name: "Eastern Naval Command",
    location: "Visakhapatnam",
    description: "Responsible for naval operations in the Bay of Bengal",
  },
  {
    name: "Southern Naval Command",
    location: "Kochi",
    description: "Training command with naval academies",
  },
  {
    name: "Andaman & Nicobar Command",
    location: "Port Blair",
    description: "Strategic command in the Andaman Sea",
  },
];

const faqItems = [
  {
    id: "1",
    title: "How do I register for the portal?",
    content:
      "To register, click on the Register button on the homepage and fill in your personnel details including your employee ID, rank, and department. Your account will be verified before activation.",
  },
  {
    id: "2",
    title: "What documents can I access on the portal?",
    content:
      "Authorized personnel can access circulars, orders, policies, manuals, forms, and other official documents based on their clearance level and department.",
  },
  {
    id: "3",
    title: "How do I apply for leave through the portal?",
    content:
      "Navigate to the Personnel section, select Leave, and submit your leave application with the required dates and reason. The application will be routed through your commanding officer for approval.",
  },
  {
    id: "4",
    title: "Is the portal accessible from mobile devices?",
    content:
      "Yes, the Indian Navy Digital Portal is fully responsive and can be accessed from any device including smartphones, tablets, and desktop computers.",
  },
  {
    id: "5",
    title: "How do I report technical issues?",
    content:
      "For technical support, use the Help section or contact the IT helpdesk at the emergency contact numbers provided in the Contact section.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <HeroCarousel slides={heroSlides} />

      {/* CTA Section */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login">
              <Button size="lg">Login</Button>
            </Link>
            <Link to="/dashboard">
              <Button
                variant="outline"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 border-white"
              >
                Explore Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            Indian Navy at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text-primary mb-6">
              About Indian Navy
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              The Indian Navy is the naval branch of the Indian Armed Forces.
              The President of India serves as the Supreme Commander of the
              Indian Navy. The Chief of Naval Staff (CNS), usually a four-star
              officer in the rank of Admiral, commands the navy.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <Card hover>
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Mission
                </h3>
                <p className="text-text-secondary text-sm">
                  To safeguard our national interests in the maritime domain and
                  to project naval power across the region.
                </p>
              </Card>
              <Card hover>
                <Anchor className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Vision
                </h3>
                <p className="text-text-secondary text-sm">
                  To be a combat-ready, credible, cohesive, and future-proof
                  force capable of operating across the full spectrum of
                  conflict.
                </p>
              </Card>
              <Card hover>
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Core Values
                </h3>
                <p className="text-text-secondary text-sm">
                  Honour, Courage, Commitment, Integrity, and Excellence guide
                  every action of the Indian Navy.
                </p>
              </Card>
            </div>
            <Link to="/about">
              <Button variant="outline">
                Read More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            Core Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} hover className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {(service.icon as any) && (
                    <span className="text-primary">
                      {service.icon === "Users" && (
                        <Users className="w-6 h-6" />
                      )}
                      {service.icon === "Compass" && (
                        <Compass className="w-6 h-6" />
                      )}
                      {service.icon === "GraduationCap" && (
                        <BookOpen className="w-6 h-6" />
                      )}
                      {service.icon === "UserPlus" && (
                        <Users className="w-6 h-6" />
                      )}
                      {service.icon === "Folder" && (
                        <FileText className="w-6 h-6" />
                      )}
                      {service.icon === "Anchor" && (
                        <Anchor className="w-6 h-6" />
                      )}
                      {service.icon === "Shield" && (
                        <Shield className="w-6 h-6" />
                      )}
                      {service.icon === "MessageSquare" && (
                        <Mail className="w-6 h-6" />
                      )}
                      {service.icon === "Building2" && (
                        <Shield className="w-6 h-6" />
                      )}
                      {service.icon === "Eye" && <Shield className="w-6 h-6" />}
                      {service.icon === "Package" && (
                        <Anchor className="w-6 h-6" />
                      )}
                      {service.icon === "Laptop" && (
                        <FileText className="w-6 h-6" />
                      )}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Commands Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary mb-6">
              Naval Commands
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              The Indian Navy operates through four major commands, each
              responsible for specific maritime regions and strategic
              operations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commands.map((command, index) => (
              <Card key={index} hover>
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {command.name}
                </h3>
                <p className="text-sm text-text-secondary mb-2">
                  {command.location}
                </p>
                <p className="text-sm text-text-muted">{command.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Why Choose This Portal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Modern", desc: "Built with latest technologies" },
              { title: "Secure", desc: "Enterprise-grade security" },
              { title: "Fast", desc: "Optimized performance" },
              { title: "Government Grade", desc: "Meets all standards" },
              { title: "Role Based Access", desc: "Controlled permissions" },
              { title: "Document Management", desc: "Centralized repository" },
              { title: "Notifications", desc: "Real-time updates" },
              { title: "Digital Services", desc: "Paperless workflows" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-text-primary mb-12">
            Contact Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Phone
              </h3>
              <p className="text-text-secondary">+91-11-23012345</p>
              <p className="text-sm text-text-muted mt-2">
                Emergency: 1800-XXX-XXXX
              </p>
            </Card>
            <Card className="text-center">
              <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Email
              </h3>
              <p className="text-text-secondary">contact@navy.gov.in</p>
              <p className="text-sm text-text-muted mt-2">
                support@navy.gov.in
              </p>
            </Card>
            <Card className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Address
              </h3>
              <p className="text-text-secondary text-sm">
                Integrated Headquarters
                <br />
                Ministry of Defence (Navy)
                <br />
                New Delhi - 110011
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
