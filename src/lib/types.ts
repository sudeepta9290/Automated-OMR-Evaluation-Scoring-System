export type Subject = {
  name: string;
  score: number;
};

export type Student = {
  id: string;
  name: string;
  subjects: Subject[];
  totalScore: number;
  status: 'Scored' | 'Flagged for Review';
  omrSheetUrl: string;
};
