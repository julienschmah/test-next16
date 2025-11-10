"use client";

import { useCallback, useState } from "react";
import type { User, LoginCredentials } from "@/app/types";
import { userService } from "@/app/services/user";
import { useAsync } from "./useAsync";

// ============================================
// TIPOS LOCAIS
// ============================================

interface UseAuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: Error | null;
}

interface UseAuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

// ============================================
// HOOK
// ============================================

export function useAuth(): UseAuthState & UseAuthActions {
  const [state, setState] = useState<UseAuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Carregar perfil ao montar
  const { data: profileData, isLoading: profileLoading } = useAsync(
    async () => {
      try {
        const response = await userService.getProfile();
        return response.data;
      } catch {
        return null;
      }
    },
    []
  );

  // Sync state with profile data - using a reducer-like pattern
  const [prevProfileLoading, setPrevProfileLoading] = useState(true);
  if (profileLoading !== prevProfileLoading) {
    setPrevProfileLoading(profileLoading);
    if (!profileLoading) {
      setState({
        user: profileData || null,
        isAuthenticated: !!profileData,
        isLoading: false,
        error: null,
      });
    }
  }

  /**
   * Login
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await userService.login(credentials);

      // Armazenar token
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", response.data.token);
        localStorage.setItem(
          "refresh_token",
          response.data.refreshToken
        );
      }

      setState({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Erro ao login");
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: err,
      });
      throw err;
    }
  }, []);

  /**
   * Logout
   */
  const logout = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      await userService.logout();

      // Remover token
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("refresh_token");
      }

      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Erro ao logout");
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err,
      }));
      throw err;
    }
  }, []);

  /**
   * Atualizar perfil
   */
  const refreshProfile = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      const response = await userService.getProfile();

      setState({
        user: response.data,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Erro ao carregar perfil");
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err,
      }));
      throw err;
    }
  }, []);

  return {
    ...state,
    login,
    logout,
    refreshProfile,
  };
}

export default useAuth;
