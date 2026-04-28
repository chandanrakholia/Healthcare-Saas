export interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
}

export type ViewMode = 'grid' | 'list';
