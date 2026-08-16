import { useEffect, useState } from 'react';
import { useClassStore } from '../../store/use-class-store';
import { SchoolClass } from '../../types/school-class';

interface ClassFormParams {
  schoolId: string;
  initial?: SchoolClass;
}

export function useClassForm({ schoolId, initial }: ClassFormParams) {
  const [name, setName] = useState(initial?.name ?? '');
  const [shift, setShift] = useState<SchoolClass['shift']>(initial?.shift ?? 'Manhã');
  const [year, setYear] = useState(String(initial?.year ?? new Date().getFullYear()));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addSchoolClass = useClassStore((state) => state.addSchoolClass);
  const updateSchoolClass = useClassStore((state) => state.updateSchoolClass);

  useEffect(() => {
    if (!initial) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(initial.name);
    setShift(initial.shift);
    setYear(String(initial.year));
  }, [initial]);

  const isValid = name.trim().length > 0 && year.trim().length === 4;

  const handleSubmit = async () => {
    if (!isValid) return false;

    setIsSubmitting(true);
    try {
      if (initial) {
        await updateSchoolClass(initial.id, { name, shift, year: Number(year) });
      } else {
        await addSchoolClass({ name, shift, year: Number(year), schoolId });
      }

      return true;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    name,
    setName,
    shift,
    setShift,
    year,
    setYear,
    isValid,
    isSubmitting,
    handleSubmit,
  };
}
