import type { ApiError, ApiResponse, RequestOptions } from "@/app/types";
import { CONFIG } from "@/app/config";

// ============================================
// TIPOS INTERNOS
// ============================================

interface RequestConfig extends RequestOptions {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  url: string;
  body?: unknown;
}

type Interceptor<T> = (data: T) => T | Promise<T>;

// ============================================
// CLASSE HTTP CLIENT
// ============================================

class HttpClient {
  private baseUrl: string;
  private requestInterceptors: Interceptor<RequestConfig>[] = [];
  private responseInterceptors: Interceptor<Response>[] = [];
  private errorInterceptors: Array<(error: ApiError) => void> = [];

  constructor(baseUrl: string = CONFIG.api.baseUrl) {
    this.baseUrl = baseUrl;
  }

  /**
   * Define a URL base
   */
  setBaseUrl(baseUrl: string): void {
    this.baseUrl = baseUrl;
  }

  /**
   * Adiciona interceptador de requisição
   */
  addRequestInterceptor(interceptor: Interceptor<RequestConfig>): void {
    this.requestInterceptors.push(interceptor);
  }

  /**
   * Adiciona interceptador de resposta
   */
  addResponseInterceptor(interceptor: Interceptor<Response>): void {
    this.responseInterceptors.push(interceptor);
  }

  /**
   * Adiciona interceptador de erro
   */
  addErrorInterceptor(interceptor: (error: ApiError) => void): void {
    this.errorInterceptors.push(interceptor);
  }

  /**
   * Executa interceptadores de requisição
   */
  private async executeRequestInterceptors(
    config: RequestConfig
  ): Promise<RequestConfig> {
    let result = config;
    for (const interceptor of this.requestInterceptors) {
      result = await interceptor(result);
    }
    return result;
  }

  /**
   * Executa interceptadores de resposta
   */
  private async executeResponseInterceptors(
    response: Response
  ): Promise<Response> {
    let result = response;
    for (const interceptor of this.responseInterceptors) {
      result = await interceptor(result);
    }
    return result;
  }

  /**
   * Executa interceptadores de erro
   */
  private async executeErrorInterceptors(error: ApiError): Promise<void> {
    for (const interceptor of this.errorInterceptors) {
      interceptor(error);
    }
  }

  /**
   * Cria um erro da API
   */
  private createApiError(
    status: number,
    message: string,
    data?: unknown
  ): ApiError {
    const error = new Error(message) as ApiError;
    error.status = status;
    error.message = message;
    error.data = data;
    error.timestamp = new Date().toISOString();
    return error;
  }

  /**
   * Faz requisição HTTP com retry
   */
  private async fetchWithRetry(
    url: string,
    options: RequestInit,
    retries: number = 0
  ): Promise<Response> {
    const maxRetries = CONFIG.api.retries;
    const retryDelay = CONFIG.api.retryDelay;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        CONFIG.api.timeout
      );

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      if (retries < maxRetries) {
        await new Promise((resolve) =>
          setTimeout(resolve, retryDelay * (retries + 1))
        );
        return this.fetchWithRetry(url, options, retries + 1);
      }
      throw error;
    }
  }

  /**
   * Faz requisição genérica
   */
  private async request<T>(
    config: RequestConfig
  ): Promise<ApiResponse<T>> {
    // Interceptadores de requisição
    config = await this.executeRequestInterceptors(config);

    // Construir URL com query params
    let url = `${this.baseUrl}${config.url}`;
    if (config.params) {
      const params = new URLSearchParams();
      Object.entries(config.params).forEach(([key, value]) => {
        params.append(key, String(value));
      });
      url += `?${params.toString()}`;
    }

    // Construir headers
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...config.headers,
    };

    // Adicionar token se existir
    const token = this.getToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Construir options
    const fetchOptions: RequestInit = {
      method: config.method,
      headers,
      cache: config.cache || "default",
    };

    if (config.body) {
      fetchOptions.body = JSON.stringify(config.body);
    }

    try {
      // Fazer requisição com retry
      let response = await this.fetchWithRetry(
        url,
        fetchOptions,
        0
      );

      // Interceptadores de resposta
      response = await this.executeResponseInterceptors(response);

      // Parsear JSON
      const data = await response.json();

      // Verificar status
      if (!response.ok) {
        const error = this.createApiError(
          response.status,
          data.message || "Erro na requisição",
          data
        );
        await this.executeErrorInterceptors(error);
        throw error;
      }

      return data as ApiResponse<T>;
    } catch (error) {
      if (error instanceof Error && "status" in error) {
        throw error;
      }

      const message =
        error instanceof Error ? error.message : "Erro desconhecido";
      const apiError = this.createApiError(500, message);
      await this.executeErrorInterceptors(apiError);
      throw apiError;
    }
  }

  /**
   * GET request
   */
  async get<T>(url: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: "GET",
      url,
      ...options,
    });
  }

  /**
   * POST request
   */
  async post<T>(
    url: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: "POST",
      url,
      body,
      ...options,
    });
  }

  /**
   * PUT request
   */
  async put<T>(
    url: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: "PUT",
      url,
      body,
      ...options,
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(url: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: "DELETE",
      url,
      ...options,
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(
    url: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: "PATCH",
      url,
      body,
      ...options,
    });
  }

  /**
   * Obtém token armazenado
   */
  private getToken(): string | null {
    // Em SSR, token pode estar em cookies
    if (typeof document === "undefined") {
      return null;
    }

    // Em client-side, obter do localStorage ou sessão
    try {
      return localStorage.getItem("auth_token") || null;
    } catch {
      return null;
    }
  }
}

// ============================================
// INSTÂNCIA GLOBAL
// ============================================

export const httpClient = new HttpClient();

/**
 * Exemplo de configuração com interceptadores:
 *
 * httpClient.addRequestInterceptor((config) => {
 *   console.log(`${config.method} ${config.url}`);
 *   return config;
 * });
 *
 * httpClient.addErrorInterceptor((error) => {
 *   if (error.status === 401) {
 *     // Redirect para login
 *   }
 * });
 */

export default httpClient;
