import { CreateClassInput, SchoolClass, UpdateClassInput } from '../types/school-class';
import { request } from './http-client';

export const classService = {
  getBySchool: async (schoolId: string): Promise<SchoolClass[]> => {
    return request<SchoolClass[]>(`/schools/${schoolId}/classes`);
  },

  create: async (input: CreateClassInput): Promise<SchoolClass> => {
    return request<SchoolClass>('/classes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
  },

  update: async (id: string, input: UpdateClassInput): Promise<SchoolClass> => {
    return request<SchoolClass>(`/classes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
  },

  remove: async (id: string): Promise<void> => {
    await request<void>(`/classes/${id}`, { method: 'DELETE' });
  },
};
