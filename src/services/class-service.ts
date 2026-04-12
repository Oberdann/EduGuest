import { CreateClassInput, SchoolClass } from "../types/school-class";

export const classService = {
  getBySchool: async (schoolId: string): Promise<SchoolClass[]> => {
    const res = await fetch(`/schools/${schoolId}/classes`);
  
    return res.json();
  },

  create: async (input: CreateClassInput): Promise<SchoolClass> => {
    const res = await fetch("/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  
    return res.json();
  },

  update: async (id: string, input: CreateClassInput): Promise<SchoolClass> => {
    const res = await fetch(`/classes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  
    return res.json();
  },

  remove: async (id: string): Promise<void> => {
    await fetch(`/classes/${id}`, { method: "DELETE" });
  },
};
