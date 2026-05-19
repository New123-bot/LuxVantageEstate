export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  category: 'Modern' | 'Luxury' | 'Futuristic' | 'Minimalist';
  tags: string[];
  description: string;
  features: string[];
  agent: {
    name: string;
    image: string;
    role: string;
  };
  stats: {
    views: string;
    saves: string;
    trend: string;
  };
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'The Obsidian Pavilion',
    price: '$12,500,000',
    location: 'Neo-Tokyo District',
    beds: 5,
    baths: 6,
    sqft: 8500,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000',
    category: 'Futuristic',
    tags: ['Smart Glass', 'Zero Emission', 'Holographic Gym'],
    description: 'A masterwork of futuristic architecture, The Obsidian Pavilion combines carbon-fiber structure with adaptive smart glass.',
    features: ['Infinity Sky Pool', 'Autonomous Security', 'AI Climate Control'],
    agent: {
      name: 'Eara Vance',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      role: 'Luxury Specialist'
    },
    stats: {
      views: '12k',
      saves: '450',
      trend: '+15%'
    }
  },
  {
    id: '2',
    title: 'Aura Heights',
    price: '$8,200,000',
    location: 'Skyline Ridge',
    beds: 4,
    baths: 4,
    sqft: 6200,
    image: 'https://images.unsplash.com/photo-1600607687940-4e5a994270b2?auto=format&fit=crop&q=80&w=2000',
    category: 'Modern',
    tags: ['Panoramic View', 'Elevated Living', 'Private Dock'],
    description: 'Breathtaking views meet minimalist design at Aura Heights.',
    features: ['Floor-to-ceiling Glass', 'Floating Terrace', 'Smart Kitchen'],
    agent: {
      name: 'Marcus Chen',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      role: 'Portfolio Manager'
    },
    stats: {
      views: '8.5k',
      saves: '320',
      trend: '+8%'
    }
  },
  {
    id: '3',
    title: 'Silver Lining Estate',
    price: '$24,000,000',
    location: 'Beverly Hills Frontier',
    beds: 7,
    baths: 9,
    sqft: 15400,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2000',
    category: 'Luxury',
    tags: ['Helipad', 'Underground Cinema', 'Oxygen Pure Air'],
    description: 'The ultimate statement of wealth and privacy.',
    features: ['20-Car Gallery', 'Indoor Forest', 'Wellness Center'],
    agent: {
      name: 'Sophia Laurent',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
      role: 'Global Advisor'
    },
    stats: {
      views: '25k',
      saves: '1.2k',
      trend: '+22%'
    }
  }
];
