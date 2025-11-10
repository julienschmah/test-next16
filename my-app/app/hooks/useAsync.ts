/**
 * 🎣 Hook - useAsync
 *
 * Hook genérico para chamadas assincronias
 * Gerencia estado de loading, erro e dados
 *
 * Uso: const { data, isLoading, error } = useAsync(() => userService.list())
 */

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiError, RequestState } from "@/app/types";

// ============================================
// HOOK
// ============================================

export function useAsync<T>(
  fn: () => Promise<T>,
  dependencies: unknown[] = []
): RequestState<T> {
  const [state, setState] = useState<RequestState<T>>({
    data: null,
    isLoading: true,
    error: null,
    isSuccess: false,
  });

  // Usar useRef para evitar recrear a função
  const fnRef = useRef(fn);
  const isMountedRef = useRef(true);
  
  // Atualizar ref quando fn mudar
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  // Memoizar a função fetch para usar em dependencies
  const fetchData = useCallback(async (): Promise<void> => {
    try {
      setState({
        data: null,
        isLoading: true,
        error: null,
        isSuccess: false,
      });

      const result = await fnRef.current();

      if (isMountedRef.current) {
        setState({
          data: result,
          isLoading: false,
          error: null,
          isSuccess: true,
          lastFetch: new Date().toISOString(),
        });
      }
    } catch (err) {
      const error = err as ApiError;

      if (isMountedRef.current) {
        setState({
          data: null,
          isLoading: false,
          error,
          isSuccess: false,
          lastFetch: new Date().toISOString(),
        });
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    void fetchData();
    return () => {
      isMountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return state;
}

export default useAsync;
