import type { FamilyTreeState } from '../types'

export const initialFamilyTree: FamilyTreeState = {
  members: [
    { id: 'keshav', initials: 'KA', name: 'Keshav Ahir', relation: 'Grandfather', birthYear: '1942', deathYear: '2019', area: 'Vadodara', color: '#e0ccb0', generation: 0 },
    { id: 'shantaben', initials: 'SA', name: 'Shantaben Ahir', relation: 'Grandmother', birthYear: '1947', area: 'Gotri', color: '#e2c5b8', generation: 0 },
    { id: 'rajesh', initials: 'RA', name: 'Rajesh Ahir', relation: 'Father', birthYear: '1970', area: 'Gotri', color: '#cbdcc2', generation: 1 },
    { id: 'anita', initials: 'AA', name: 'Anita Ahir', relation: 'Mother', birthYear: '1974', area: 'Gotri', color: '#ead1a8', generation: 1 },
    { id: 'yash', initials: 'YA', name: 'Yash Ahir', relation: 'You', birthYear: '1998', area: 'Gotri', color: '#bdd3d8', generation: 2, isCurrentUser: true },
    { id: 'neha', initials: 'NA', name: 'Neha Ahir', relation: 'Sister', birthYear: '2002', area: 'Alkapuri', color: '#e7c4d0', generation: 2 },
  ],
  relationships: [
    { id: 'rel-keshav', memberId: 'keshav', connectedToId: 'yash', relationship: 'Grandfather', status: 'verified', visibility: 'approved_members', createdAt: '12 Aug 2026' },
    { id: 'rel-shantaben', memberId: 'shantaben', connectedToId: 'yash', relationship: 'Grandmother', status: 'verified', visibility: 'approved_members', createdAt: '12 Aug 2026' },
    { id: 'rel-rajesh', memberId: 'rajesh', connectedToId: 'yash', relationship: 'Father', status: 'verified', visibility: 'approved_members', createdAt: '12 Aug 2026' },
    { id: 'rel-anita', memberId: 'anita', connectedToId: 'yash', relationship: 'Mother', status: 'verified', visibility: 'approved_members', createdAt: '12 Aug 2026' },
    { id: 'rel-neha', memberId: 'neha', connectedToId: 'yash', relationship: 'Sister', status: 'verified', visibility: 'approved_members', createdAt: '18 Aug 2026' },
  ],
}
