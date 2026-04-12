import { CreateSchoolInput, School } from "../types/school";


const BASE_URL = "/schools";

export const schoolService = {
  getAll: async (): Promise<School[]> => {
    const res = await fetch(BASE_URL);
    return res.json();
  },

  getById: async (id: string): Promise<School> => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return res.json();
  },

  create: async (input: CreateSchoolInput): Promise<School> => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    return res.json();
  },

  update: async (id: string, input: CreateSchoolInput): Promise<School> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    return res.json();
  },

  remove: async (id: string): Promise<void> => {
    await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  },
};
