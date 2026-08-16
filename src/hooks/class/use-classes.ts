import { useEffect, useState } from 'react';
import { useClassStore } from '../../store/use-class-store';
import { CreateClassInput, SchoolClass, UpdateClassInput } from '../../types/school-class';

const EMPTY_CLASSES: SchoolClass[] = [];

export function useClasses(schoolId: string) {
  const [search, setSearch] = useState('');

  const classes = useClassStore((state) => state.classesBySchool[schoolId]) ?? EMPTY_CLASSES;
  const fetchClasses = useClassStore((state) => state.fetchClasses);
  const addSchoolClass = useClassStore((state) => state.addSchoolClass);
  const updateSchoolClass = useClassStore((state) => state.updateSchoolClass);
  const removeSchoolClass = useClassStore((state) => state.deleteSchoolClass);
  const isLoading = useClassStore((state) => state.loadingSchools[schoolId] ?? false);
  const error = useClassStore((state) => state.error);

  useEffect(() => {
    if (!schoolId) return;

    void fetchClasses(schoolId).catch(() => undefined);
  }, [fetchClasses, schoolId]);

  const filtered = classes.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = (input: Omit<CreateClassInput, 'schoolId'>) =>
    addSchoolClass({ ...input, schoolId });

  const handleUpdate = (id: string, input: UpdateClassInput) => updateSchoolClass(id, input);
  const handleDelete = (id: string) => removeSchoolClass(id, schoolId);

  return {
    classes: filtered,
    isLoading,
    error,
    search,
    setSearch,
    addSchoolClass: handleAdd,
    updateSchoolClass: handleUpdate,
    deleteSchoolClass: handleDelete,
  };
}
