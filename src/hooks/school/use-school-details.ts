import { useEffect, useMemo } from 'react';
import { useSchoolStore } from '../../store/use-school-store';

export function useSchoolDetail(id: string) {
  const schools = useSchoolStore((state) => state.schools);
  const hasLoaded = useSchoolStore((state) => state.hasLoaded);
  const isLoading = useSchoolStore((state) => state.isLoading);
  const error = useSchoolStore((state) => state.error);
  const fetchSchools = useSchoolStore((state) => state.fetchSchools);

  useEffect(() => {
    void fetchSchools().catch(() => undefined);
  }, [fetchSchools]);

  const school = useMemo(() => {
    return schools.find((s) => s.id === id) || null;
  }, [schools, id]);

  return { school, isLoading, error, isMissing: hasLoaded && !school };
}
