import { Mission } from '../types'

export const missions: Mission[] = [
  {
    id: '1',
    name: 'Operation Sankalp',
    type: 'Anti-Piracy',
    status: 'ongoing',
    startDate: '2024-01-15',
    location: 'Gulf of Aden'
  },
  {
    id: '2',
    name: 'Coastal Security Patrol',
    type: 'Security',
    status: 'ongoing',
    startDate: '2024-02-01',
    location: 'West Coast'
  },
  {
    id: '3',
    name: 'Exercise Milan',
    type: 'Training',
    status: 'planned',
    startDate: '2024-04-15',
    endDate: '2024-04-20',
    location: 'Visakhapatnam'
  },
  {
    id: '4',
    name: 'Humanitarian Assistance',
    type: 'HADR',
    status: 'completed',
    startDate: '2024-02-10',
    endDate: '2024-02-15',
    location: 'Indian Ocean'
  }
]
