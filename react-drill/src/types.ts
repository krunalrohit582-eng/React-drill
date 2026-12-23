export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  validTill: number;
  role?: string;
  skills?: string[];
}