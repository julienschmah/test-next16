/**
 * 🌐 Middleware - Subdomínios
 *
 * Gerencia diferentes subdomínios (api, admin, app, etc)
 * e roteia para o lugar correto
 *
 * Usar em: app/middleware.ts ou criar proxy.ts
 */

import { NextRequest, NextResponse } from "next/server";
import type { SubdomainConfig, SubdomainContext } from "@/app/types";

// ============================================
// CONFIGURAÇÃO DE SUBDOMÍNIOS
// ============================================

const SUBDOMAIN_CONFIGS: Record<string, SubdomainConfig> = {
  api: {
    name: "api",
    baseUrl: "http://localhost:3001",
    isActive: true,
    description: "API Backend",
    features: ["rest", "graphql"],
  },
  admin: {
    name: "admin",
    baseUrl: "http://localhost:3000/admin",
    isActive: true,
    description: "Admin Panel",
    features: ["dashboard", "users", "settings"],
  },
  app: {
    name: "app",
    baseUrl: "http://localhost:3000/app",
    isActive: true,
    description: "Application",
    features: ["dashboard", "profile"],
  },
  default: {
    name: "default",
    baseUrl: "http://localhost:3000",
    isActive: true,
    description: "Main App",
  },
};

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

/**
 * Extrai o subdomínio do host
 */
export function extractSubdomain(host: string): string | null {
  const parts = host.split(".");

  // localhost:3000 (development)
  if (parts[0] === "localhost") {
    return null;
  }

  // *.example.com
  if (parts.length > 2 && parts[0]) {
    return parts[0];
  }

  return null;
}

/**
 * Obter contexto do subdomínio
 */
export function getSubdomainContext(request: NextRequest): SubdomainContext {
  const host = request.headers.get("host") || "";
  const protocol = request.headers.get("x-forwarded-proto") || "http";
  const subdomain = extractSubdomain(host);

  const config = subdomain ? SUBDOMAIN_CONFIGS[subdomain] : undefined;

  return {
    subdomain,
    host,
    protocol: protocol as "http" | "https",
    config,
  };
}

/**
 * Verificar se subdomínio é válido
 */
export function isValidSubdomain(subdomain: string | null): boolean {
  if (!subdomain) return true; // Padrão sempre válido
  return subdomain in SUBDOMAIN_CONFIGS;
}

/**
 * Obter configuração do subdomínio
 */
export function getSubdomainConfig(
  subdomain: string | null
): SubdomainConfig | undefined {
  if (!subdomain) return SUBDOMAIN_CONFIGS["default"];
  return SUBDOMAIN_CONFIGS[subdomain];
}

// ============================================
// MIDDLEWARE
// ============================================

/**
 * Middleware para processar subdomínios
 *
 * Adicione a app/middleware.ts ou proxy.ts
 */
export function withSubdomainMiddleware(request: NextRequest): NextResponse | null {
  const context = getSubdomainContext(request);

  // Validar subdomínio
  if (!isValidSubdomain(context.subdomain)) {
    return NextResponse.json(
      { error: "Subdomínio inválido" },
      { status: 400 }
    );
  }

  // Obter configuração
  const config = getSubdomainConfig(context.subdomain);

  // Validar se está ativo
  if (config && !config.isActive) {
    return NextResponse.json(
      { error: "Subdomínio desativado" },
      { status: 503 }
    );
  }

  // Adicionar headers customizados
  const response = NextResponse.next();
  response.headers.set("x-subdomain", context.subdomain || "default");
  response.headers.set("x-subdomain-config", JSON.stringify(config));

  return response;
}

// ============================================
// EXPORTS
// ============================================

export { SUBDOMAIN_CONFIGS };
export type { SubdomainConfig, SubdomainContext };
