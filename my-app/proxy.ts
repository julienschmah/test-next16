import { NextRequest, NextResponse } from 'next/server';
import { withSubdomainMiddleware } from './app/middleware/subdomains';

/**
 * Proxy Middleware do Next.js 16
 *
 * Processa:
 * - Extração de subdomínios (reservados e dinâmicos)
 * - Busca de empresas no backend
 * - Validação de subdomínios
 * - Contexto de subdomínio para requisições
 */
export async function proxy(request: NextRequest): Promise<NextResponse> {
  // 1. Processar subdomínio (aguarda busca de empresa se necessário)
  const response = await withSubdomainMiddleware(request);

  // 2. Adicionar headers customizados
  response.headers.set('x-url', request.url);
  response.headers.set('x-pathname', request.nextUrl.pathname);
  response.headers.set('x-timestamp', new Date().toISOString());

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
