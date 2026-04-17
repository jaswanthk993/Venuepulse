
export interface VenueSession {
  id: string;
  name: string;
  location: string;
  startTime: string;
  status: 'active' | 'upcoming' | 'completed';
}

export interface Zone {
  id: string;
  name: string;
  congestion: number; // 0-100
  capacity: number;
  currentFans: number;
  type: 'concourse' | 'seating' | 'gate' | 'f&b';
}

export interface UserRewardPoints {
  total: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  nextTierProgress: number;
}

export const mockVenueData: Zone[] = [
  { id: 'z1', name: 'West Gate Entrance', congestion: 85, capacity: 5000, currentFans: 4250, type: 'gate' },
  { id: 'z2', name: 'Fan Zone East', congestion: 30, capacity: 2000, currentFans: 600, type: 'concourse' },
  { id: 'z3', name: 'Main Concourse', congestion: 65, capacity: 10000, currentFans: 6500, type: 'concourse' },
  { id: 'z4', name: 'Beer Garden', congestion: 95, capacity: 800, currentFans: 760, type: 'f&b' },
  { id: 'z5', name: 'Family Lounge', congestion: 15, capacity: 400, currentFans: 60, type: 'concourse' },
  { id: 'z6', name: 'Premium Seating Deck', congestion: 45, capacity: 1500, currentFans: 675, type: 'seating' },
];

export const mockUserPoints: UserRewardPoints = {
  total: 1250,
  tier: 'Silver',
  nextTierProgress: 62,
};
