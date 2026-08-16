import { useState } from 'react';
import { School } from '../../types/school';
import { useSchoolStore } from '../../store/use-school-store';

interface SchoolFormParams {
  initial?: School;
}

export function useSchoolForm({ initial }: SchoolFormParams = {}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [address, setAddress] = useState(initial?.address ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? '');
  const [principalName, setPrincipalName] = useState(initial?.principalName ?? '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const addSchool = useSchoolStore((state) => state.addSchool);
  const updateSchool = useSchoolStore((state) => state.updateSchool);

  const isValid = name.trim().length > 0 && address.trim().length > 0;

  const handleSubmit = async () => {
    if (!isValid) return false;

    setIsSubmitting(true);
    try {
      if (initial) {
        await updateSchool(initial.id, { name, address, phone, principalName });
      } else {
        await addSchool({ name, address, phone, principalName });
      }

      return true;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    name,
    setName,
    address,
    setAddress,
    phone,
    setPhone,
    principalName,
    setPrincipalName,
    isValid,
    isSubmitting,
    handleSubmit,
  };
}
