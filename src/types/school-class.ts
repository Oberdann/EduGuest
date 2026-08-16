export interface SchoolClass {
  id: string;
  schoolId: string;
  name: string;
  shift: 'Manhã' | 'Tarde' | 'Noite' | 'Integral';
  year: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateClassInput = {
  schoolId: string;
  name: string;
  shift: SchoolClass['shift'];
  year: number;
};

export type UpdateClassInput = Omit<CreateClassInput, 'schoolId'>;
