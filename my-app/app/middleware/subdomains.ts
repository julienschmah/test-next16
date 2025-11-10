import { NextRequest, NextResponse } from 'next/server';
import type { SubdomainConfig, SubdomainContext } from '@/app/types';

/**
 * Configuração de Subdomínios
 *
 * Define os subdomínios disponíveis e suas rotas
 */
const SUBDOMAIN_CONFIGS: Record<string, SubdomainConfig> = {
  api: {
    name: 'api',
    baseUrl: process.env['NEXT_PUBLIC_API_URL'] || 'http://localhost:3001',
    isActive: true,
    features: ['rest', 'graphql'],
  },
  admin: {
    name: 'admin',
    baseUrl: process.env['NEXT_PUBLIC_ADMIN_URL'] || 'http://localhost:3000/admin',
    isActive: true,
    features: ['dashboard', 'analytics', 'users'],
  },
  app: {
    name: 'app',
    baseUrl: process.env['NEXT_PUBLIC_APP_URL'] || 'http://localhost:3000/app',
    isActive: true,
    features: ['app', 'members'],
  },
  ['default']: {
    name: 'default',
    baseUrl: process.env['NEXT_PUBLIC_BASE_URL'] || 'http://localhost:3000',
    isActive: true,
    features: ['main', 'auth', 'home'],
  },
};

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
 * Obtém o contexto de subdomínio da requisição
 */
export function getSubdomainContext(request: NextRequest): SubdomainContext {
  const host = request.headers.get('host') || '';
  const protocol = request.headers.get('x-forwarded-proto') || 'http';
  const subdomain = extractSubdomain(host);

  return {
    subdomain: subdomain || 'default',
    host,
    protocol: protocol as 'http' | 'https',
    config: getSubdomainConfig(subdomain || 'default'),
  };
}

/**
 * Verifica se o subdomínio é válido
 */
export function isValidSubdomain(subdomain: string | null): boolean {
  if (!subdomain) return true; // localhost é sempre válido
  return subdomain in SUBDOMAIN_CONFIGS;
}

/**
 * Obtém a configuração de um subdomínio
 */
export function getSubdomainConfig(
  subdomain: string | null
): SubdomainConfig {
  const configSubdomain = subdomain || 'default';

  if (isValidSubdomain(configSubdomain)) {
    return SUBDOMAIN_CONFIGS[configSubdomain] as SubdomainConfig;
  }

  return SUBDOMAIN_CONFIGS['default'] as SubdomainConfig;
}

/**
 * Middleware que processa subdomínios
 *
 * Valida e adiciona contexto de subdomínio à resposta
 */
export function withSubdomainMiddleware(request: NextRequest): NextResponse {
  const context = getSubdomainContext(request);

  // Se subdomínio inválido, redirecionar para main
  if (!isValidSubdomain(context.subdomain) && context.subdomain !== 'default') {
    return NextResponse.redirect(
      new URL('/', `${context.protocol}://${context.host}`)
    );
  }

  const response = NextResponse.next();

  // Adicionar headers com contexto de subdomínio
  response.headers.set('x-subdomain', context.subdomain || 'default');
  response.headers.set('x-subdomain-config', JSON.stringify(context.config));

  return response;
}

export { SUBDOMAIN_CONFIGS };
export type { SubdomainConfig, SubdomainContext };
