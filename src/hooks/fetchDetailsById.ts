// hooks/useFetchAnime.ts
import { useEffect, useState } from "react";

export const useFetchDetailsById = (id: string) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
      const json = await response.json();
      setData(json.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  return { data, loading, error };
};
