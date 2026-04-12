import { useState } from "react";
import { useRouter } from "expo-router";
import { useSchools } from "./use-school";
import { School } from "../../types/school";

interface SchoolFormParams {
  initial?: School;
}

export function useSchoolForm({ initial }: SchoolFormParams = {}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [principalName, setPrincipalName] = useState(
    initial?.principalName ?? "",
  );

  const router = useRouter();
  const { addSchool, updateSchool } = useSchools();

  const isValid = name.trim().length > 0 && address.trim().length > 0;

  const handleSubmit = async () => {
    if (!isValid) return;

    if (initial) {
      await updateSchool(initial.id, { name, address, phone, principalName });

      router.back();
      
      return;
    }

    await addSchool({ name, address, phone, principalName });
    router.back();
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
    handleSubmit,
  };
}
