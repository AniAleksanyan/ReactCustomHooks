import { useState } from "react";

export function usePut<T = any>(defaultUrl?: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const putData = async (body: any, url?: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        url || defaultUrl!, 
        {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        }
    );
      const result = await res.json();
      setData(result);
      return result;
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, putData };
}