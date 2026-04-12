import { useEffect, useState } from "react";
import { useSchoolStore } from "../../store/use-school-store";
import { School } from "../../types/school";

export function useSchoolDetail(id: string) {
  const [school, setSchool] = useState<School | null>(null);
  const { schools, fetchSchools } = useSchoolStore();

  useEffect(() => {
    if (schools.length === 0) fetchSchools();
  }, []);

  useEffect(() => {
    const found = schools.find((s) => s.id === id);

    if (!found) return;
    
    setSchool(found);
  }, [schools, id]);

  return { school };
}
