/**
 * 👤 User Service
 *
 * Service para gerenciar usuários
 * Estende BaseService com métodos específicos de usuário
 *
 * Uso: import { userService } from '@/app/services/user'
 */

import type { ApiResponse, LoginResponse, User } from "@/app/types";
import BaseService from "./base";
import { httpClient } from "@/app/lib/api/http-client";

// ============================================
// TIPOS LOCAIS
// ============================================

interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role?: User["role"];
}

interface UpdateUserPayload {
  name?: string;
  email?: string;
  avatar?: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

// ============================================
// USER SERVICE
// ============================================

class UserService extends BaseService {
  constructor() {
    super("/users");
  }

  /**
   * Login com email e senha
   */
  async login(payload: LoginPayload): Promise<ApiResponse<LoginResponse>> {
    return httpClient.post<LoginResponse>(`${this.basePath}/login`, payload);
  }

  /**
   * Registrar novo usuário
   */
  async register(payload: CreateUserPayload): Promise<ApiResponse<User>> {
    return httpClient.post<User>(`${this.basePath}/register`, payload);
  }

  /**
   * Logout
   */
  async logout(): Promise<ApiResponse<void>> {
    return httpClient.post<void>(`${this.basePath}/logout`);
  }

  /**
   * Obter perfil do usuário logado
   */
  async getProfile(): Promise<ApiResponse<User>> {
    return httpClient.get<User>(`${this.basePath}/me`);
  }

  /**
   * Atualizar perfil do usuário logado
   */
  async updateProfile(payload: UpdateUserPayload): Promise<ApiResponse<User>> {
    return httpClient.patch<User>(`${this.basePath}/me`, payload);
  }

  /**
   * Mudar senha
   */
  async changePassword(
    oldPassword: string,
    newPassword: string
  ): Promise<ApiResponse<void>> {
    return httpClient.post<void>(`${this.basePath}/change-password`, {
      oldPassword,
      newPassword,
    });
  }

  /**
   * Solicitar reset de senha
   */
  async requestPasswordReset(email: string): Promise<ApiResponse<void>> {
    return httpClient.post<void>(`${this.basePath}/forgot-password`, {
      email,
    });
  }

  /**
   * Reset de senha com token
   */
  async resetPassword(
    token: string,
    newPassword: string
  ): Promise<ApiResponse<void>> {
    return httpClient.post<void>(`${this.basePath}/reset-password`, {
      token,
      newPassword,
    });
  }

  /**
   * Atualizar usuário (admin only)
   */
  async updateUser(
    id: string,
    payload: Partial<CreateUserPayload>
  ): Promise<ApiResponse<User>> {
    return this.update<User>(id, payload);
  }

  /**
   * Deletar usuário (admin only)
   */
  async deleteUser(id: string): Promise<ApiResponse<void>> {
    return this.delete<void>(id);
  }
}

// ============================================
// INSTÂNCIA GLOBAL
// ============================================

export const userService = new UserService();

export default userService;
