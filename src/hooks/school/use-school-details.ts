import { useEffect, useMemo } from 'react';
import { useSchoolStore } from '../../store/use-school-store';

export function useSchoolDetail(id: string) {
  const { schools, fetchSchools } = useSchoolStore();

  useEffect(() => {
    if (schools.length === 0) {
      fetchSchools();
    }
  }, [schools.length, fetchSchools]);

  const school = useMemo(() => {
    return schools.find((s) => s.id === id) || null;
  }, [schools, id]);

  return { school };
}
