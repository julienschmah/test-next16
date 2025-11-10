/**
 * 📚 Service Base
 *
 * Classe base para todos os services de API
 * Fornece métodos comuns para CRUD e paginação
 *
 * Uso: import { BaseService } from '@/app/services/base'
 */

import { httpClient } from "@/app/lib/api/http-client";
import type {
  ApiResponse,
  PaginatedApiResponse,
  PaginatedResponse,
  PaginationParams,
  RequestOptions,
} from "@/app/types";

// ============================================
// CLASSE BASE
// ============================================

export abstract class BaseService {
  /** Endpoint base do serviço */
  protected basePath: string;

  constructor(basePath: string) {
    this.basePath = basePath;
  }

  /**
   * GET - Obter um recurso por ID
   */
  async getById<T>(
    id: string | number,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return httpClient.get<T>(`${this.basePath}/${id}`, options);
  }

  /**
   * GET - Listar todos os recursos (com paginação)
   */
  async list<T>(
    params?: Partial<PaginationParams>,
    options?: RequestOptions
  ): Promise<PaginatedApiResponse<T>> {
    const queryParams: Record<string, string | number | boolean> = {
      page: params?.page || 1,
      pageSize: params?.pageSize || 10,
      sortBy: params?.sortBy || "createdAt",
      sortOrder: params?.sortOrder || "desc",
    };

    if (params?.search) {
      queryParams["search"] = params.search;
    }

    return httpClient.get<PaginatedResponse<T>>(this.basePath, {
      ...options,
      params: queryParams,
    });
  }

  /**
   * POST - Criar um novo recurso
   */
  async create<T>(body: unknown, options?: RequestOptions): Promise<ApiResponse<T>> {
    return httpClient.post<T>(this.basePath, body, options);
  }

  /**
   * PUT - Atualizar um recurso completo
   */
  async update<T>(
    id: string | number,
    body: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return httpClient.put<T>(`${this.basePath}/${id}`, body, options);
  }

  /**
   * PATCH - Atualização parcial
   */
  async patch<T>(
    id: string | number,
    body: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return httpClient.patch<T>(`${this.basePath}/${id}`, body, options);
  }

  /**
   * DELETE - Deletar um recurso
   */
  async delete<T = void>(
    id: string | number,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return httpClient.delete<T>(`${this.basePath}/${id}`, options);
  }

  /**
   * GET - Buscar com filtros customizados
   */
  async search<T>(
    filters: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<ApiResponse<T[]>> {
    return httpClient.get<T[]>(`${this.basePath}/search`, {
      ...options,
      params: filters as Record<string, string | number | boolean>,
    });
  }
}

export default BaseService;
