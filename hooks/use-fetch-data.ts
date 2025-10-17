import { PostgrestSingleResponse } from "@supabase/supabase-js";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

const useFetchData = <T>(
  queryFn: () => Promise<PostgrestSingleResponse<T[]>>
) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await queryFn();

    if (result.error) {
      setError(result.error.message);
      setLoading(false);
      return;
    }

    setData(result.data ?? []);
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

export default useFetchData;
