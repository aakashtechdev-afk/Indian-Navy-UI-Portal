import { Ship } from '../types'

export const ships: Ship[] = [
  {
    id: '1',
    name: 'INS Vikramaditya',
    type: 'Aircraft Carrier',
    class: 'Kiev-class',
    status: 'available',
    location: 'Karwar',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=250&fit=crop'
  },
  {
    id: '2',
    name: 'INS Vikrant',
    type: 'Aircraft Carrier',
    class: 'Indigenous',
    status: 'available',
    location: 'Kochi',
    image: 'https://images.unsplash.com/photo-1580748142471-6a8d71dce9c8?w=400&h=250&fit=crop'
  },
  {
    id: '3',
    name: 'INS Chennai',
    type: 'Destroyer',
    class: 'Kolkata-class',
    status: 'deployed',
    location: 'Indian Ocean',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop'
  },
  {
    id: '4',
    name: 'INS Kochi',
    type: 'Destroyer',
    class: 'Kolkata-class',
    status: 'available',
    location: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=400&h=250&fit=crop'
  },
  {
    id: '5',
    name: 'INS Talwar',
    type: 'Frigate',
    class: 'Talwar-class',
    status: 'maintenance',
    location: 'Mumbai Dockyard',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=250&fit=crop'
  },
  {
    id: '6',
    name: 'INS Tabar',
    type: 'Frigate',
    class: 'Talwar-class',
    status: 'available',
    location: 'Goa',
    image: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=400&h=250&fit=crop'
  }
]
