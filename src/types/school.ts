import { SchoolClass } from './school-class';

export interface School {
  id: string;
  name: string;
  address: string;
  phone?: string;
  principalName?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateSchoolInput = {
  name: string;
  address: string;
  phone?: string;
  principalName?: string;
};

export type UpdateClassInput = {
  name?: string;
  shift?: SchoolClass['shift'];
  year?: number;
};
