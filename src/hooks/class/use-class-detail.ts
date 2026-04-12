import { useEffect, useState } from "react";
import { useClassStore } from "../../store/use-class-store";
import { SchoolClass } from "../../types/school-class";

export function useClassDetail(id: string, schoolId: string) {
  const { classes, fetchClasses } = useClassStore();
  const [schoolClass, setSchoolClass] = useState<SchoolClass | null>(null);

  useEffect(() => {
    if (classes.length === 0) fetchClasses(schoolId);
  }, []);

  useEffect(() => {
    const found = classes.find((c) => c.id === id);
  
    if (!found) return;

    setSchoolClass(found);
  }, [classes, id]);

  return { schoolClass };
}
