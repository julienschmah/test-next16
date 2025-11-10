import { BaseService } from './base';
import { httpClient } from '@/app/lib/api/http-client';
import type { Company, CompanyPlan, ApiResponse } from '@/app/types';

/**
 * Serviço de Empresas
 *
 * Uso:
 * ```typescript
 * const response = await companyService.getBySlug('acme');
 * const companies = await companyService.list();
 * const newCompany = await companyService.create({ name, slug, plan, ... });
 * ```
 */
export class CompanyService extends BaseService {
  constructor() {
    super('/companies');
  }

  /**
   * Busca empresa por slug (subdomínio)
   *
   * @param slug - Slug único da empresa
   * @returns Response com dados da empresa ou null
   *
   * @example
   * const response = await companyService.getBySlug('acme');
   * if (response.success) {
   *   console.log(response.data);
   * }
   */
  async getBySlug(slug: string): Promise<Company | null> {
    try {
      const response = await httpClient.get<Company>(
        `${this.basePath}/by-slug/${slug}`
      );
      return (response as unknown as ApiResponse<Company>)?.data || null;
    } catch (error) {
      console.error(`[CompanyService] Erro ao buscar empresa: ${slug}`, error);
      return null;
    }
  }

  /**
   * Cria nova empresa
   *
   * @param data - Dados da empresa (sem id, createdAt, updatedAt)
   * @returns Response com empresa criada
   *
   * @example
   * const response = await companyService.create({
   *   name: 'ACME Corp',
   *   slug: 'acme',
   *   subdomain: 'acme',
   *   baseUrl: 'http://acme.localhost:3000',
   *   isActive: true,
   *   plan: 'professional',
   * });
   */
  async createCompany(
    data: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<Company>> {
    return httpClient.post<Company>(this.basePath, data);
  }

  /**
   * Atualiza plano da empresa
   *
   * @param companyId - ID da empresa
   * @param plan - Novo plano (starter, professional, enterprise)
   * @returns Response com empresa atualizada
   *
   * @example
   * const response = await companyService.updatePlan('1', 'enterprise');
   */
  async updatePlan(
    companyId: string,
    plan: CompanyPlan
  ): Promise<ApiResponse<Company>> {
    return httpClient.patch<Company>(`${this.basePath}/${companyId}`, {
      plan,
    });
  }

  /**
   * Ativa/desativa empresa
   *
   * @param companyId - ID da empresa
   * @param isActive - Ativo ou inativo
   * @returns Response com empresa atualizada
   */
  async setActive(
    companyId: string,
    isActive: boolean
  ): Promise<ApiResponse<Company>> {
    return httpClient.patch<Company>(`${this.basePath}/${companyId}`, {
      isActive,
    });
  }

  /**
   * Busca todas as empresas do usuário autenticado
   *
   * @returns Lista de empresas
   *
   * @example
   * const response = await companyService.myCompanies();
   * if (response.success) {
   *   console.log(response.data);
   * }
   */
  async myCompanies(): Promise<Company[]> {
    try {
      const response = await httpClient.get<Company[]>(
        `${this.basePath}/me`
      );
      return (response as unknown as ApiResponse<Company[]>)?.data || [];
    } catch (error) {
      console.error('[CompanyService] Erro ao buscar minhas empresas', error);
      return [];
    }
  }
}

/**
 * Instância singleton do serviço de empresas
 *
 * Uso em toda a aplicação:
 * ```typescript
 * import { companyService } from '@/app/services';
 * const company = await companyService.getBySlug('acme');
 * ```
 */
export const companyService = new CompanyService();
