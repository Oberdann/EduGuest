import { create } from 'zustand';
import { schoolService } from '../services/school-service';
import { CreateSchoolInput, School } from '../types/school';

interface SchoolState {
  schools: School[];
  hasLoaded: boolean;
  isLoading: boolean;
  error: string | null;
  fetchSchools: (force?: boolean) => Promise<void>;
  addSchool: (input: CreateSchoolInput) => Promise<School>;
  updateSchool: (id: string, input: CreateSchoolInput) => Promise<School>;
  deleteSchool: (id: string) => Promise<void>;
}

let schoolsRequest: Promise<void> | null = null;

function getErrorMessage(action: string) {
  return `Erro ao ${action}. Tente novamente.`;
}

export const useSchoolStore = create<SchoolState>((set, get) => ({
  schools: [],
  hasLoaded: false,
  isLoading: false,
  error: null,

  fetchSchools: async (force = false) => {
    if (!force && get().hasLoaded) return;
    
    if (schoolsRequest) return schoolsRequest;

    schoolsRequest = (async () => {
      set({ isLoading: true, error: null });

      try {
        const schools = await schoolService.getAll();
        set({ schools, hasLoaded: true });
      } catch (error) {
        set({ error: getErrorMessage('carregar escolas') });
        throw error;
      } finally {
        set({ isLoading: false });
        schoolsRequest = null;
      }
    })();

    return schoolsRequest;
  },

  addSchool: async (input) => {
    set({ error: null });
    try {
      const school = await schoolService.create(input);
      set((state) => ({ schools: [...state.schools, school], hasLoaded: true }));
      return school;
    } catch (error) {
      set({ error: getErrorMessage('criar escola') });
      throw error;
    }
  },

  updateSchool: async (id, input) => {
    set({ error: null });
    try {
      const school = await schoolService.update(id, input);
      set((state) => ({
        schools: state.schools.map((item) => (item.id === id ? school : item)),
      }));
      return school;
    } catch (error) {
      set({ error: getErrorMessage('atualizar escola') });
      throw error;
    }
  },

  deleteSchool: async (id) => {
    set({ error: null });
    try {
      await schoolService.remove(id);
      set((state) => ({ schools: state.schools.filter((school) => school.id !== id) }));
    } catch (error) {
      set({ error: getErrorMessage('excluir escola') });
      throw error;
    }
  },
}));
