import { create } from 'zustand';
import { classService } from '../services/class-service';
import { CreateClassInput, SchoolClass, UpdateClassInput } from '../types/school-class';

interface ClassState {
  classesBySchool: Record<string, SchoolClass[]>;
  loadedSchools: Record<string, boolean>;
  loadingSchools: Record<string, boolean>;
  error: string | null;
  fetchClasses: (schoolId: string, force?: boolean) => Promise<void>;
  addSchoolClass: (input: CreateClassInput) => Promise<SchoolClass>;
  updateSchoolClass: (id: string, input: UpdateClassInput) => Promise<SchoolClass>;
  deleteSchoolClass: (id: string, schoolId: string) => Promise<void>;
}

const classRequests = new Map<string, Promise<void>>();

function getErrorMessage(action: string) {
  return `Erro ao ${action}. Tente novamente.`;
}

export const useClassStore = create<ClassState>((set, get) => ({
  classesBySchool: {},
  loadedSchools: {},
  loadingSchools: {},
  error: null,

  fetchClasses: async (schoolId, force = false) => {
    if (!force && get().loadedSchools[schoolId]) return;

    const pendingRequest = classRequests.get(schoolId);
    if (pendingRequest) return pendingRequest;

    const currentRequest = (async () => {
      set((state) => ({
        error: null,
        loadingSchools: { ...state.loadingSchools, [schoolId]: true },
      }));

      try {
        const classes = await classService.getBySchool(schoolId);

        set((state) => ({
          classesBySchool: { ...state.classesBySchool, [schoolId]: classes },
          loadedSchools: { ...state.loadedSchools, [schoolId]: true },
        }));
      } catch (error) {
        set({ error: getErrorMessage('carregar turmas') });

        throw error;
      } finally {
        
        set((state) => ({
          loadingSchools: { ...state.loadingSchools, [schoolId]: false },
        }));
        classRequests.delete(schoolId);
      }
    })();

    classRequests.set(schoolId, currentRequest);
    return currentRequest;
  },

  addSchoolClass: async (input) => {
    set({ error: null });
    try {
      const schoolClass = await classService.create(input);
      set((state) => ({
        classesBySchool: {
          ...state.classesBySchool,
          [schoolClass.schoolId]: [
            ...(state.classesBySchool[schoolClass.schoolId] ?? []),
            schoolClass,
          ],
        },
        loadedSchools: { ...state.loadedSchools, [schoolClass.schoolId]: true },
      }));
      return schoolClass;
    } catch (error) {
      set({ error: getErrorMessage('criar turma') });
      throw error;
    }
  },

  updateSchoolClass: async (id, input) => {
    set({ error: null });
    try {
      const schoolClass = await classService.update(id, input);
      set((state) => ({
        classesBySchool: Object.fromEntries(
          Object.entries(state.classesBySchool).map(([schoolId, classes]) => [
            schoolId,
            classes.map((item) => (item.id === id ? schoolClass : item)),
          ]),
        ),
      }));
      return schoolClass;
    } catch (error) {
      set({ error: getErrorMessage('atualizar turma') });
      throw error;
    }
  },

  deleteSchoolClass: async (id, schoolId) => {
    set({ error: null });
    try {
      await classService.remove(id);
      set((state) => ({
        classesBySchool: {
          ...state.classesBySchool,
          [schoolId]: (state.classesBySchool[schoolId] ?? []).filter((item) => item.id !== id),
        },
      }));
    } catch (error) {
      set({ error: getErrorMessage('excluir turma') });
      throw error;
    }
  },
}));
