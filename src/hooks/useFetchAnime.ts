// hooks/useFetchAnime.ts
import { useEffect, useState } from "react";

export const useFetchAnime = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnime = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.jikan.moe/v4/top/anime");
      const json = await response.json();
      setData(json.data); // Jikan returns data in a 'data' object
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnime();
  }, []);

  return { data, loading, error };
};
