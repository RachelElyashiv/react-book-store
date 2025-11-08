// src/hooks/useApi.hook.ts
import { useState, useCallback } from 'react';

// טיפוס עבור תוצאת הבקשה
interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

type RequestFunction = <TResponse>(
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
  body?: any,
  headers?: HeadersInit
) => Promise<ApiResponse<TResponse>>;

function useApi(): { data: any | null; loading: boolean; error: string | null; sendRequest: RequestFunction } {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendRequest = useCallback(async <TResponse>(
    url: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
    body: any = null,
    headers: HeadersInit = { 'Content-Type': 'application/json' }
  ): Promise<ApiResponse<TResponse>> => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const config: RequestInit = {
        method,
        headers: headers,
      };

      if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
        config.body = JSON.stringify(body);
      }

      const response = await fetch(url, config);

      if (!response.ok) {
        const errorDetail = await response.text();
        let errorMessage = `Network response was not ok: ${response.status} ${response.statusText}`;
        if (errorDetail) {
            try {
                const parsedError = JSON.parse(errorDetail);
                errorMessage += ` - ${parsedError.message || JSON.stringify(parsedError)}`;
            } catch (e) {
                errorMessage += ` - ${errorDetail}`;
            }
        }
        throw new Error(errorMessage);
      }

      const contentType = response.headers.get("content-type");
      let resultData: TResponse | null = null;
      if (contentType && contentType.includes("application/json") && response.status !== 204) {
        resultData = await response.json();
      } else if (response.status === 204) {
          resultData = null;
      } else {
          resultData = (await response.text()) as TResponse;
      }

      setData(resultData);
      return { data: resultData, loading: false, error: null };
    } catch (err: any) {
      console.error("Error in useApi:", err);
      setError(err.message || "An unexpected error occurred.");
      return { data: null, loading: false, error: err.message || "An unexpected error occurred." };
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, sendRequest };
}

export default useApi;