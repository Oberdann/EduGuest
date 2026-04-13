import { useEffect, useMemo } from 'react';
import { useClassStore } from '../../store/use-class-store';

export function useClassDetail(id: string, schoolId: string) {
  const { classes, fetchClasses } = useClassStore();

  useEffect(() => {
    if (classes.length === 0 && schoolId) {
      fetchClasses(schoolId);
    }
  }, [classes.length, fetchClasses, schoolId]);

  const schoolClass = useMemo(() => {
    return classes.find((c) => c.id === id) || null;
  }, [classes, id]);

  return { schoolClass };
}
