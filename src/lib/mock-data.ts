import { Student } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const omrSheetImages = PlaceHolderImages.filter(img => img.id.startsWith('omr-sheet'));

export const mockStudents: Student[] = [
  {
    id: 'STU-001',
    name: 'Aarav Sharma',
    subjects: [
      { name: 'Physics', score: 18 },
      { name: 'Chemistry', score: 15 },
      { name: 'Math', score: 20 },
      { name: 'Biology', score: 17 },
      { name: 'English', score: 19 },
    ],
    totalScore: 89,
    status: 'Scored',
    omrSheetUrl: omrSheetImages[0]?.imageUrl || 'https://picsum.photos/seed/omr1/400/565',
  },
  {
    id: 'STU-002',
    name: 'Sanya Iyer',
    subjects: [
      { name: 'Physics', score: 12 },
      { name: 'Chemistry', score: 14 },
      { name: 'Math', score: 10 },
      { name: 'Biology', score: 11 },
      { name: 'English', score: 15 },
    ],
    totalScore: 62,
    status: 'Scored',
    omrSheetUrl: omrSheetImages[1]?.imageUrl || 'https://picsum.photos/seed/omr2/400/565',
  },
  {
    id: 'STU-003',
    name: 'Rohan Mehta',
    subjects: [
      { name: 'Physics', score: 19 },
      { name: 'Chemistry', score: 20 },
      { name: 'Math', score: 18 },
      { name: 'Biology', score: 19 },
      { name: 'English', score: 20 },
    ],
    totalScore: 96,
    status: 'Scored',
    omrSheetUrl: omrSheetImages[2]?.imageUrl || 'https://picsum.photos/seed/omr3/400/565',
  },
  {
    id: 'STU-004',
    name: 'Priya Patel',
    subjects: [
      { name: 'Physics', score: 9 },
      { name: 'Chemistry', score: 12 },
      { name: 'Math', score: 11 },
      { name: 'Biology', score: 8 },
      { name: 'English', score: 13 },
    ],
    totalScore: 53,
    status: 'Flagged for Review',
    omrSheetUrl: omrSheetImages[3]?.imageUrl || 'https://picsum.photos/seed/omr4/400/565',
  },
  {
    id: 'STU-005',
    name: 'Arjun Singh',
    subjects: [
      { name: 'Physics', score: 16 },
      { name: 'Chemistry', score: 18 },
      { name: 'Math', score: 17 },
      { name: 'Biology', score: 15 },
      { name: 'English', score: 17 },
    ],
    totalScore: 83,
    status: 'Scored',
    omrSheetUrl: omrSheetImages[4]?.imageUrl || 'https://picsum.photos/seed/omr5/400/565',
  },
    {
    id: 'STU-006',
    name: 'Diya Gupta',
    subjects: [
      { name: 'Physics', score: 14 },
      { name: 'Chemistry', score: 13 },
      { name: 'Math', score: 15 },
      { name: 'Biology', score: 16 },
      { name: 'English', score: 14 },
    ],
    totalScore: 72,
    status: 'Scored',
    omrSheetUrl: omrSheetImages[0]?.imageUrl || 'https://picsum.photos/seed/omr6/400/565',
  },
  {
    id: 'STU-007',
    name: 'Kabir Khan',
    subjects: [
      { name: 'Physics', score: 7 },
      { name: 'Chemistry', score: 10 },
      { name: 'Math', score: 9 },
      { name: 'Biology', score: 11 },
      { name: 'English', score: 12 },
    ],
    totalScore: 49,
    status: 'Flagged for Review',
    omrSheetUrl: omrSheetImages[1]?.imageUrl || 'https://picsum.photos/seed/omr7/400/565',
  },
];
