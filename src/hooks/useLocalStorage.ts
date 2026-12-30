import { useEffect, useState } from 'react';

const readValue = <T>(key: string, initialValue: T[]): T[] => {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null');

    return Array.isArray(value) ? value : initialValue;
  } catch {
    return initialValue;
  }
};

export function useLocalStorage<T>(key: string) {
  const [value, setValue] = useState<T[]>(() => readValue<T>(key, []));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      return;
    }
  }, [key, value]);

  return [value, setValue] as const;
}
