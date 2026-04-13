import { create, StateCreator } from 'zustand';
import { CreateClassInput, SchoolClass } from '../types/school-class';
import { UpdateClassInput } from '../types/school';

interface ClassState {
  classes: SchoolClass[];
  isLoading: boolean;
  error: string | null;

  fetchClasses: (schoolId: string) => Promise<void>;
  addSchoolClass: (input: CreateClassInput) => Promise<void>;
  updateSchoolClass: (id: string, input: UpdateClassInput) => Promise<void>;
  deleteSchoolClass: (id: string) => Promise<void>;
}

type SetState = Parameters<StateCreator<ClassState>>[0];

const jsonHeaders = {
  'Content-Type': 'application/json',
};

const handleError = (set: SetState, message: string) => {
  set({ error: message });
};

export const useClassStore = create<ClassState>((set) => ({
  classes: [],
  isLoading: false,
  error: null,

  fetchClasses: async (schoolId) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch(`/schools/${schoolId}/classes`);

      if (!res.ok) throw new Error();

      const data: SchoolClass[] = await res.json();

      set({ classes: data });
    } catch {
      handleError(set, 'Erro ao carregar turmas');
    } finally {
      set({ isLoading: false });
    }
  },

  addSchoolClass: async (input) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch('/classes', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(input),
      });

      if (!res.ok) throw new Error();

      const newClass: SchoolClass = await res.json();

      set((state) => ({
        classes: [...state.classes, newClass],
      }));
    } catch {
      handleError(set, 'Erro ao criar turma');
    } finally {
      set({ isLoading: false });
    }
  },

  updateSchoolClass: async (id, input) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch(`/classes/${id}`, {
        method: 'PUT',
        headers: jsonHeaders,
        body: JSON.stringify(input),
      });

      if (!res.ok) throw new Error();

      const updated: SchoolClass = await res.json();

      set((state) => ({
        classes: state.classes.map((c) => (c.id === id ? updated : c)),
      }));
    } catch {
      handleError(set, 'Erro ao atualizar turma');
    } finally {
      set({ isLoading: false });
    }
  },

  deleteSchoolClass: async (id) => {
    set({ isLoading: true, error: null });

    try {
      const res = await fetch(`/classes/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error();

      set((state) => ({
        classes: state.classes.filter((c) => c.id !== id),
      }));
    } catch {
      handleError(set, 'Erro ao deletar turma');
    } finally {
      set({ isLoading: false });
    }
  },
}));
