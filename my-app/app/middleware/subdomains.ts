import { NextRequest, NextResponse } from 'next/server';
import type { SubdomainConfig, SubdomainContext, Company } from '@/app/types';

/**
 * Subdomínios Reservados (Sistema)
 *
 * Estes subdomínios são reservados para funcionalidades do sistema
 * Não podem ser usados como slugs de empresa
 */
const RESERVED_SUBDOMAINS: Record<string, SubdomainConfig> = {
  api: {
    name: 'api',
    baseUrl: process.env['NEXT_PUBLIC_API_URL'] || 'http://localhost:3001',
    isActive: true,
    features: ['rest', 'graphql'],
    type: 'system',
  },
  admin: {
    name: 'admin',
    baseUrl: process.env['NEXT_PUBLIC_ADMIN_URL'] || 'http://localhost:3000/admin',
    isActive: true,
    features: ['dashboard', 'analytics', 'users', 'companies'],
    type: 'system',
  },
  app: {
    name: 'app',
    baseUrl: process.env['NEXT_PUBLIC_APP_URL'] || 'http://localhost:3000/app',
    isActive: true,
    features: ['app', 'members'],
    type: 'system',
  },
  ['default']: {
    name: 'default',
    baseUrl: process.env['NEXT_PUBLIC_BASE_URL'] || 'http://localhost:3000',
    isActive: true,
    features: ['main', 'auth', 'home', 'landing'],
    type: 'system',
  },
};

/**
 * Busca empresa por slug (subdomínio) no backend
 *
 * @param slug - Slug único da empresa (usado como subdomínio)
 * @returns Dados da empresa ou null se não encontrada
 */
async function findCompanyBySlug(slug: string): Promise<Company | null> {
  try {
    const apiUrl = process.env['NEXT_PUBLIC_API_URL'] || 'http://localhost:3001';
    const response = await fetch(`${apiUrl}/companies/by-slug/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Erro ao buscar empresa: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`[Subdomains] Erro ao buscar empresa "${slug}":`, error);
    return null;
  }
}

/**
 * Cria configuração de subdomínio a partir de uma empresa
 */
function createCompanySubdomainConfig(company: Company): SubdomainConfig {
  return {
    name: company.slug,
    baseUrl: company.baseUrl || (process.env['NEXT_PUBLIC_API_URL'] || 'http://localhost:3001'),
    isActive: company.isActive,
    features: getCompanyFeatures(company.plan),
    type: 'company',
    company: {
      id: company.id,
      name: company.name,
      slug: company.slug,
      plan: company.plan,
    },
  };
}

/**
 * Define features baseado no plano da empresa
 */
function getCompanyFeatures(plan: string): string[] {
  const featuresByPlan: Record<string, string[]> = {
    starter: ['dashboard', 'basic-analytics', 'members-basic'],
    professional: ['dashboard', 'advanced-analytics', 'members-full', 'api-access'],
    enterprise: [
      'dashboard',
      'advanced-analytics',
      'members-full',
      'api-access',
      'custom-domain',
      'sso',
      'audit-logs',
    ],
  };

  return featuresByPlan[plan as string] || featuresByPlan['starter'] || [];
}

/**
 * Extrai o subdomínio da requisição
 *
 * @example
 * - host: "api.localhost:3000" → "api"
 * - host: "localhost:3000" → null
 * - host: "subdomain.example.com" → "subdomain"
 */
export function extractSubdomain(host: string): string | null {
  // Para localhost:3000, não há subdomínio
  if (!host || host.startsWith('localhost')) {
    return null;
  }

  // Separar por pontos
  const parts = host.split('.');

  // Se tiver mais de 2 partes (subdomain.example.com)
  if (parts.length > 2 && parts[0]) {
    return parts[0];
  }

  return null;
}

/**
 * Obtém o contexto de subdomínio da requisição (ASYNC)
 */
export async function getSubdomainContext(request: NextRequest): Promise<SubdomainContext> {
  const host = request.headers.get('host') || '';
  const protocol = request.headers.get('x-forwarded-proto') || 'http';
  const subdomain = extractSubdomain(host);

  // Se subdomínio extraído, validar se é reservado ou buscar empresa
  const effectiveSubdomain = subdomain || 'default';
  const config = await getSubdomainConfig(effectiveSubdomain);

  return {
    subdomain: effectiveSubdomain,
    host,
    protocol: protocol as 'http' | 'https',
    config,
  };
}

/**
 * Verifica se o subdomínio é válido (reservado ou empresa ativa)
 */
export async function isValidSubdomain(subdomain: string | null): Promise<boolean> {
  if (!subdomain) return true; // localhost é sempre válido

  // Subdomínios reservados sempre são válidos
  if (subdomain in RESERVED_SUBDOMAINS) {
    return true;
  }

  // Busca empresa dinâmica
  const company = await findCompanyBySlug(subdomain);
  return company !== null && company.isActive;
}

/**
 * Obtém a configuração de um subdomínio
 */
export async function getSubdomainConfig(
  subdomain: string | null
): Promise<SubdomainConfig> {
  if (!subdomain) {
    return RESERVED_SUBDOMAINS['default'] as SubdomainConfig;
  }

  // Se é reservado, retorna direto
  if (subdomain in RESERVED_SUBDOMAINS) {
    return RESERVED_SUBDOMAINS[subdomain] as SubdomainConfig;
  }

  // Se é empresa, busca e cria configuração
  const company = await findCompanyBySlug(subdomain);
  if (company && company.isActive) {
    return createCompanySubdomainConfig(company);
  }

  return RESERVED_SUBDOMAINS['default'] as SubdomainConfig;
}

/**
 * Middleware que processa subdomínios
 *
 * Valida e adiciona contexto de subdomínio à resposta
 */
export async function withSubdomainMiddleware(request: NextRequest): Promise<NextResponse> {
  const context = await getSubdomainContext(request);

  // Se subdomínio inválido, redirecionar para main
  if (!(await isValidSubdomain(context.subdomain)) && context.subdomain !== 'default') {
    return NextResponse.redirect(
      new URL('/', `${context.protocol}://${context.host}`)
    );
  }

  const response = NextResponse.next();

  // Adicionar headers com contexto de subdomínio
  response.headers.set('x-subdomain', context.subdomain || 'default');
  response.headers.set('x-subdomain-config', JSON.stringify(context.config));

  // Se é empresa, adicionar headers extras
  if (context.config.company) {
    response.headers.set('x-company-id', context.config.company.id);
    response.headers.set('x-company-slug', context.config.company.slug);
  }

  return response;
}

export { RESERVED_SUBDOMAINS };
export type { SubdomainConfig, SubdomainContext };
