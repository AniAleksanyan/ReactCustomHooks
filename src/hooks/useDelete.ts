import { useState } from "react";

export function useDelete(defaultUrl?: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteData = async (url?: string) => {
    setLoading(true);
    setError(null);
    try {
      await fetch(
        url || defaultUrl!, 
        { 
            method: "DELETE" 
        }
    );
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {loading, error, deleteData };
}