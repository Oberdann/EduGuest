import { create, StateCreator } from 'zustand';
import { CreateSchoolInput, School } from '../types/school';

interface SchoolState {
  schools: School[];
  isLoading: boolean;
  error: string | null;

  fetchSchools: () => Promise<void>;
  addSchool: (input: CreateSchoolInput) => Promise<void>;
  updateSchool: (id: string, input: CreateSchoolInput) => Promise<void>;
  deleteSchool: (id: string) => Promise<void>;
}

type SetState = Parameters<StateCreator<SchoolState>>[0];

const jsonHeaders = {
  'Content-Type': 'application/json',
};

const handleError = (set: SetState, message: string) => {
  set({ error: message });
};

export const useSchoolStore = create<SchoolState>((set) => ({
  schools: [],
  isLoading: false,
  error: null,

  fetchSchools: async () => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch('/schools');

      if (!res.ok) throw new Error();

      const data: School[] = await res.json();

      set({ schools: data });
    } catch {
      handleError(set, 'Erro ao carregar escolas');
    } finally {
      set({ isLoading: false });
    }
  },

  addSchool: async (input) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch('/schools', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(input),
      });

      if (!res.ok) throw new Error();

      const newSchool: School = await res.json();

      set((state) => ({
        schools: [...state.schools, newSchool],
      }));
    } catch {
      handleError(set, 'Erro ao criar escola');
    } finally {
      set({ isLoading: false });
    }
  },

  updateSchool: async (id, input) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch(`/schools/${id}`, {
        method: 'PUT',
        headers: jsonHeaders,
        body: JSON.stringify(input),
      });

      if (!res.ok) throw new Error();

      const updated: School = await res.json();

      set((state) => ({
        schools: state.schools.map((s) => (s.id === id ? updated : s)),
      }));
    } catch {
      handleError(set, 'Erro ao atualizar escola');
    } finally {
      set({ isLoading: false });
    }
  },

  deleteSchool: async (id) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch(`/schools/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error();

      set((state) => ({
        schools: state.schools.filter((s) => s.id !== id),
      }));
    } catch {
      handleError(set, 'Erro ao deletar escola');
    } finally {
      set({ isLoading: false });
    }
  },
}));
