// Officer Types
export interface Officer {
  id: string
  name: string
  rank: string
  department: string
  contact: string
  email: string
  image: string
  designation: string
}

// Personnel Types
export interface Personnel {
  id: string
  name: string
  rank: string
  department: string
  status: 'active' | 'on-leave' | 'deployed'
  location: string
}

// Ship Types
export interface Ship {
  id: string
  name: string
  type: string
  class: string
  status: 'available' | 'maintenance' | 'deployed'
  location: string
  image: string
}

// Aircraft Types
export interface Aircraft {
  id: string
  name: string
  type: string
  status: 'ready' | 'maintenance' | 'deployed'
  location: string
}

// Submarine Types
export interface Submarine {
  id: string
  name: string
  class: string
  status: 'ready' | 'maintenance' | 'deployed'
  location: string
}

// News Types
export interface News {
  id: string
  title: string
  category: string
  date: string
  summary: string
  image: string
  isPinned?: boolean
  isBreaking?: boolean
}

// Circular Types
export interface Circular {
  id: string
  title: string
  number: string
  date: string
  category: string
  type: 'circular' | 'order' | 'notice'
  isPinned?: boolean
}

// Download Types
export interface Download {
  id: string
  title: string
  category: string
  type: 'form' | 'policy' | 'manual' | 'instruction'
  size: string
  date: string
}

// Event Types
export interface Event {
  id: string
  title: string
  type: 'exercise' | 'training' | 'meeting' | 'ceremony'
  date: string
  location: string
  description: string
}

// Mission Types
export interface Mission {
  id: string
  name: string
  type: string
  status: 'ongoing' | 'completed' | 'planned'
  startDate: string
  endDate?: string
  location: string
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'danger'
  date: string
  isRead: boolean
}

// User Types
export interface User {
  id: string
  name: string
  rank: string
  email: string
  employeeId: string
  department: string
  avatar: string
  role: 'admin' | 'officer' | 'sailor'
}

// Menu Item Types
export interface MenuItem {
  id: string
  label: string
  icon: string
  path?: string
  children?: MenuItem[]
  badge?: number
}

// Stats Types
export interface StatCard {
  label: string
  value: number
  icon: string
  color: string
  trend?: string
}
