import { useEffect, useState } from 'react';
import { useSchoolStore } from '../../store/use-school-store';

export function useSchools() {
  const schools = useSchoolStore((state) => state.schools);
  const fetchSchools = useSchoolStore((state) => state.fetchSchools);
  const deleteSchool = useSchoolStore((state) => state.deleteSchool);
  const isLoading = useSchoolStore((state) => state.isLoading);
  const error = useSchoolStore((state) => state.error);
  const [search, setSearch] = useState('');

  useEffect(() => {
    void fetchSchools().catch(() => undefined);
  }, [fetchSchools]);

  const filtered = schools.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase()),
  );

  return {
    schools: filtered,
    isLoading,
    error,
    search,
    setSearch,
    deleteSchool,
  };
}
