import { MenuItem } from '../types'

export const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/dashboard'
  },
  {
    id: 'personnel',
    label: 'Personnel',
    icon: 'Users',
    path: '/personnel',
    children: [
      { id: 'officer-directory', label: 'Officer Directory', icon: 'User', path: '/personnel/officers' },
      { id: 'sailor-directory', label: 'Sailor Directory', icon: 'User', path: '/personnel/sailors' },
      { id: 'transfers', label: 'Transfers', icon: 'ArrowRightLeft', path: '/personnel/transfers' },
      { id: 'attendance', label: 'Attendance', icon: 'CalendarCheck', path: '/personnel/attendance' },
      { id: 'leave', label: 'Leave', icon: 'Calendar', path: '/personnel/leave' },
      { id: 'duty-roster', label: 'Duty Roster', icon: 'Clock', path: '/personnel/roster' },
      { id: 'training-records', label: 'Training Records', icon: 'BookOpen', path: '/personnel/training' },
      { id: 'promotion', label: 'Promotion', icon: 'TrendingUp', path: '/personnel/promotion' },
      { id: 'performance', label: 'Performance', icon: 'Award', path: '/personnel/performance' }
    ]
  },
  {
    id: 'operations',
    label: 'Operations',
    icon: 'Compass',
    path: '/operations',
    children: [
      { id: 'fleet-operations', label: 'Fleet Operations', icon: 'Anchor', path: '/operations/fleet' },
      { id: 'mission-planning', label: 'Mission Planning', icon: 'Map', path: '/operations/missions' },
      { id: 'exercise-schedule', label: 'Exercise Schedule', icon: 'Target', path: '/operations/exercises' },
      { id: 'patrol-reports', label: 'Patrol Reports', icon: 'FileText', path: '/operations/patrols' },
      { id: 'mission-logs', label: 'Mission Logs', icon: 'ScrollText', path: '/operations/logs' },
      { id: 'fleet-deployment', label: 'Fleet Deployment', icon: 'Ship', path: '/operations/deployment' }
    ]
  },
  {
    id: 'fleet',
    label: 'Fleet',
    icon: 'Anchor',
    path: '/fleet',
    children: [
      { id: 'ships', label: 'Ships', icon: 'Ship', path: '/fleet/ships' },
      { id: 'aircraft', label: 'Aircraft', icon: 'Plane', path: '/fleet/aircraft' },
      { id: 'submarines', label: 'Submarines', icon: 'Submarine', path: '/fleet/submarines' }
    ]
  },
  {
    id: 'commands',
    label: 'Commands',
    icon: 'Building2',
    path: '/commands',
    children: [
      { id: 'western-command', label: 'Western Naval Command', icon: 'MapPin', path: '/commands/western' },
      { id: 'eastern-command', label: 'Eastern Naval Command', icon: 'MapPin', path: '/commands/eastern' },
      { id: 'southern-command', label: 'Southern Naval Command', icon: 'MapPin', path: '/commands/southern' },
      { id: 'andaman-command', label: 'Andaman & Nicobar Command', icon: 'MapPin', path: '/commands/andaman' }
    ]
  },
  {
    id: 'training',
    label: 'Training',
    icon: 'GraduationCap',
    path: '/training',
    children: [
      { id: 'courses', label: 'Courses', icon: 'Book', path: '/training/courses' },
      { id: 'schedule', label: 'Schedule', icon: 'Calendar', path: '/training/schedule' },
      { id: 'academies', label: 'Academies', icon: 'Building', path: '/training/academies' },
      { id: 'certifications', label: 'Certifications', icon: 'Award', path: '/training/certifications' }
    ]
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: 'Folder',
    path: '/documents',
    children: [
      { id: 'circulars', label: 'Circulars', icon: 'FileText', path: '/documents/circulars' },
      { id: 'orders', label: 'Orders', icon: 'ScrollText', path: '/documents/orders' },
      { id: 'policies', label: 'Policies', icon: 'Shield', path: '/documents/policies' },
      { id: 'manuals', label: 'Manuals', icon: 'BookOpen', path: '/documents/manuals' },
      { id: 'forms', label: 'Forms', icon: 'File', path: '/documents/forms' },
      { id: 'downloads', label: 'Downloads', icon: 'Download', path: '/documents/downloads' },
      { id: 'archives', label: 'Archives', icon: 'Archive', path: '/documents/archives' }
    ]
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'BarChart3',
    path: '/reports',
    children: [
      { id: 'monthly-reports', label: 'Monthly Reports', icon: 'Calendar', path: '/reports/monthly' },
      { id: 'operational-reports', label: 'Operational Reports', icon: 'Activity', path: '/reports/operational' },
      { id: 'personnel-reports', label: 'Personnel Reports', icon: 'Users', path: '/reports/personnel' },
      { id: 'fleet-reports', label: 'Fleet Reports', icon: 'Ship', path: '/reports/fleet' },
      { id: 'mission-reports', label: 'Mission Reports', icon: 'Target', path: '/reports/missions' }
    ]
  },
  {
    id: 'circulars',
    label: 'Circulars',
    icon: 'ScrollText',
    path: '/circulars',
    badge: 3
  },
  {
    id: 'notices',
    label: 'Notices',
    icon: 'Bell',
    path: '/notices',
    badge: 5
  },
  {
    id: 'downloads',
    label: 'Downloads',
    icon: 'Download',
    path: '/downloads'
  },
  {
    id: 'calendar',
    label: 'Calendar',
    icon: 'Calendar',
    path: '/calendar'
  },
  {
    id: 'media',
    label: 'Media',
    icon: 'Image',
    path: '/media',
    children: [
      { id: 'photos', label: 'Photos', icon: 'Camera', path: '/media/photos' },
      { id: 'videos', label: 'Videos', icon: 'Video', path: '/media/videos' },
      { id: 'press-releases', label: 'Press Releases', icon: 'Newspaper', path: '/media/press' },
      { id: 'publications', label: 'Publications', icon: 'Book', path: '/media/publications' }
    ]
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: 'LineChart',
    path: '/analytics'
  },
  {
    id: 'support',
    label: 'Support',
    icon: 'HelpCircle',
    path: '/support'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'Settings',
    path: '/settings',
    children: [
      { id: 'profile', label: 'Profile', icon: 'User', path: '/settings/profile' },
      { id: 'password', label: 'Password', icon: 'Lock', path: '/settings/password' },
      { id: 'preferences', label: 'Preferences', icon: 'Sliders', path: '/settings/preferences' },
      { id: 'notifications', label: 'Notifications', icon: 'Bell', path: '/settings/notifications' },
      { id: 'security', label: 'Security', icon: 'Shield', path: '/settings/security' }
    ]
  }
]
