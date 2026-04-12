import { useEffect, useState } from "react";
import { useSchoolStore } from "../../store/use-school-store";

export function useSchools() {
  const {
    schools,
    fetchSchools,
    addSchool,
    updateSchool,
    deleteSchool,
    isLoading,
    error,
  } = useSchoolStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchSchools();
  }, []);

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
    addSchool,
    updateSchool,
    deleteSchool,
  };
}
