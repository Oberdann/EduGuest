import { CreateSchoolInput, School } from '../types/school';
import { request } from './http-client';

const BASE_URL = '/schools';

export const schoolService = {
  getAll: async (): Promise<School[]> => {
    return request<School[]>(BASE_URL);
  },

  getById: async (id: string): Promise<School> => {
    return request<School>(`${BASE_URL}/${id}`);
  },

  create: async (input: CreateSchoolInput): Promise<School> => {
    return request<School>(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
  },

  update: async (id: string, input: CreateSchoolInput): Promise<School> => {
    return request<School>(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
  },

  remove: async (id: string): Promise<void> => {
    await request<void>(`${BASE_URL}/${id}`, { method: 'DELETE' });
  },
};
