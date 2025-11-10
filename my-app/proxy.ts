import { NextRequest, NextResponse } from 'next/server';
import { withSubdomainMiddleware } from './app/middleware/subdomains';

/**
 * Proxy Middleware do Next.js 16
 *
 * Processa:
 * - Extração de subdomínios
 * - Validação de subdomínios
 * - Contexto de subdomínio para requisições
 *
 * @example Urls suportadas:
 * - http://localhost:3000 (app principal)
 * - http://api.localhost:3000 (API)
 * - http://admin.localhost:3000 (Admin)
 */
export function middleware(request: NextRequest): NextResponse {
  // 1. Processar subdomínio
  const response = withSubdomainMiddleware(request);

  // 2. Adicionar headers customizados
  response.headers.set('x-url', request.url);
  response.headers.set('x-pathname', request.nextUrl.pathname);

  return response;
}

/**
 * Configuração de quais rotas devem passar pelo middleware
 *
 * Padrão: Todas as rotas
 * Excluir: Arquivos estáticos, _next, api, etc
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
