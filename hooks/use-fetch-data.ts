import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

export const useFetchData = <T>(queryFn: () => Promise<T>) => {
  const [data, setData] = useState<T>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await queryFn();

    setData(result);
    setLoading(false);
    setError(null);
  }, [queryFn]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
};
