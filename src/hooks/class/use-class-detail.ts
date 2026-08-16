import { useEffect, useMemo } from 'react';
import { useClassStore } from '../../store/use-class-store';
import { SchoolClass } from '../../types/school-class';

const EMPTY_CLASSES: SchoolClass[] = [];

export function useClassDetail(id: string, schoolId: string) {
  const classes = useClassStore((state) => state.classesBySchool[schoolId]) ?? EMPTY_CLASSES;
  const hasLoaded = useClassStore((state) => state.loadedSchools[schoolId] ?? !schoolId);
  const isLoading = useClassStore((state) => state.loadingSchools[schoolId] ?? false);
  const error = useClassStore((state) => state.error);
  const fetchClasses = useClassStore((state) => state.fetchClasses);

  useEffect(() => {
    if (schoolId) void fetchClasses(schoolId).catch(() => undefined);
  }, [fetchClasses, schoolId]);

  const schoolClass = useMemo(() => {
    return classes.find((c) => c.id === id) || null;
  }, [classes, id]);

  return { schoolClass, isLoading, error, isMissing: hasLoaded && !schoolClass };
}
