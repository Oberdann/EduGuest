import { useEffect, useState } from "react";
import { useClassStore } from "../../store/use-class-store";
import { CreateClassInput } from "../../types/school-class";
import { UpdateClassInput } from "../../types/school";

export function useClasses(schoolId: string) {
  const [search, setSearch] = useState("");

  const {
    classes,
    fetchClasses,
    addSchoolClass,
    updateSchoolClass,
    deleteSchoolClass,
    isLoading,
    error,
  } = useClassStore();


  useEffect(() => {
    if (!schoolId) return;
  
    fetchClasses(schoolId);
  }, [schoolId]);

  const filtered = classes.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleAdd = (input: Omit<CreateClassInput, "schoolId">) =>
    addSchoolClass({ ...input, schoolId });

  const handleUpdate = (id: string, input: UpdateClassInput) =>
    updateSchoolClass(id, input);

  return {
    classes: filtered,
    isLoading,
    error,
    search,
    setSearch,
    addSchoolClass: handleAdd,
    updateSchoolClass: handleUpdate,
    deleteSchoolClass,
  };
}
