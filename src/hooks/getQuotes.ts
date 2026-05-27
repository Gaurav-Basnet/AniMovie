import { useEffect, useState } from "react";

export const useQuotes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchQuotes = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes");
      const json = await response.json();
      setData(json);
      setLoading(false);
    } catch (err: any) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  return { data, loading };
};
