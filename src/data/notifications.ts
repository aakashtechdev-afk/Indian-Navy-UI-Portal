import { Notification } from '../types'

export const notifications: Notification[] = [
  {
    id: '1',
    title: 'New Circular Posted',
    message: 'Annual Promotion Board 2024 notification has been released.',
    type: 'info',
    date: '2024-03-15T10:30:00',
    isRead: false
  },
  {
    id: '2',
    title: 'Leave Approved',
    message: 'Your leave application from March 20-25 has been approved.',
    type: 'success',
    date: '2024-03-15T09:15:00',
    isRead: false
  },
  {
    id: '3',
    title: 'Training Reminder',
    message: 'Advanced Warfare Training starts on April 20. Please confirm attendance.',
    type: 'warning',
    date: '2024-03-14T16:45:00',
    isRead: true
  },
  {
    id: '4',
    title: 'System Maintenance',
    message: 'Portal will be under maintenance on March 18 from 2 AM to 4 AM.',
    type: 'danger',
    date: '2024-03-14T14:00:00',
    isRead: true
  },
  {
    id: '5',
    title: 'Document Uploaded',
    message: 'Your personnel document has been successfully uploaded.',
    type: 'success',
    date: '2024-03-13T11:30:00',
    isRead: true
  }
]
