export interface ApiResponse<T = unknown> {
  /** Dados da resposta */
  data: T;
  /** Mensagem de sucesso/erro */
  message?: string;
  /** Status da requisição */
  success: boolean;
  /** Código de erro (se houver) */
  error?: string;
  /** Timestamp da resposta */
  timestamp: string;
}

/**
 * Resposta com paginação
 */
export interface PaginatedResponse<T> {
  /** Dados da página */
  items: T[];
  /** Página atual */
  page: number;
  /** Total de itens por página */
  pageSize: number;
  /** Total de itens */
  total: number;
  /** Total de páginas */
  totalPages: number;
  /** Tem próxima página? */
  hasNextPage: boolean;
  /** Tem página anterior? */
  hasPreviousPage: boolean;
}

/**
 * Resposta paginada com wrapper
 */
export interface PaginatedApiResponse<T> {
  data: PaginatedResponse<T>;
  message?: string;
  success: boolean;
  error?: string;
  timestamp: string;
}

// ============================================
// USUÁRIO & AUTENTICAÇÃO
// ============================================

/**
 * Usuário do sistema
 */
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: "admin" | "user" | "moderator";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Sessão de autenticação
 */
export interface AuthSession {
  user: User;
  token: string;
  expiresAt: string;
}

/**
 * Dados de login
 */
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Resposta de login
 */
export interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// ============================================
// REQUEST/RESPONSE
// ============================================

/**
 * Opções de requisição HTTP
 */
export interface RequestOptions {
  /** Headers customizados */
  headers?: Record<string, string>;
  /** Timeout em ms */
  timeout?: number;
  /** Retry automático */
  retry?: number;
  /** Query params */
  params?: Record<string, string | number | boolean>;
  /** Cache a resposta? */
  cache?: "default" | "no-cache" | "no-store";
}

/**
 * Erro de API
 */
export interface ApiError extends Error {
  /** Status HTTP */
  status: number;
  /** Mensagem de erro */
  message: string;
  /** Dados adicionais */
  data?: unknown;
  /** Código de erro */
  code?: string;
  /** Timestamp */
  timestamp: string;
}

// ============================================
// PAGINAÇÃO
// ============================================

/**
 * Parâmetros de paginação
 */
export interface PaginationParams {
  /** Página (começa em 1) */
  page: number;
  /** Itens por página */
  pageSize: number;
  /** Campo para ordenar */
  sortBy?: string;
  /** Direção: asc ou desc */
  sortOrder?: "asc" | "desc";
  /** Busca/filtro */
  search?: string;
}

// ============================================
// EMPRESAS & SUBDOMÍNIOS
// ============================================

/**
 * Plano da Empresa
 */
export type CompanyPlan = 'starter' | 'professional' | 'enterprise';

/**
 * Dados da Empresa (dinâmico por subdomínio)
 */
export interface Company {
  /** ID único da empresa */
  id: string;
  /** Nome da empresa */
  name: string;
  /** Slug único (usado no subdomínio) */
  slug: string;
  /** Subdomínio */
  subdomain: string;
  /** URL base */
  baseUrl: string;
  /** Está ativa? */
  isActive: boolean;
  /** Plano */
  plan: CompanyPlan;
  /** Logo */
  logo?: string;
  /** Descrição */
  description?: string;
  /** Data de criação */
  createdAt: Date;
  /** Data de atualização */
  updatedAt: Date;
}

/**
 * Informações de Empresa no Config
 */
export interface CompanyInfo {
  id: string;
  name: string;
  slug: string;
  plan: CompanyPlan;
}

/**
 * Tipo de Subdomínio (reservado ou empresa)
 */
export type SubdomainType = 'system' | 'company';

/**
 * Configuração de Subdomínio
 */
export interface SubdomainConfig {
  /** Nome do subdomínio (ex: 'api', 'admin', 'app', 'acme') */
  name: string;
  /** URL base do subdomínio */
  baseUrl: string;
  /** Está ativo? */
  isActive: boolean;
  /** Funcionalidades habilitadas */
  features: string[];
  /** Tipo de subdomínio */
  type: SubdomainType;
  /** Informações da empresa (se type='company') */
  company?: CompanyInfo;
  /** Descrição */
  description?: string;
}

/**
 * Contexto do subdomínio
 */
export interface SubdomainContext {
  /** Nome do subdomínio atual */
  subdomain: string;
  /** Host completo */
  host: string;
  /** Protocolo */
  protocol: "http" | "https";
  /** Configuração do subdomínio */
  config: SubdomainConfig;
}

// ============================================
// NAVEGAÇÃO
// ============================================

/**
 * Item de menu/navegação
 */
export interface NavItem {
  /** ID único */
  id: string;
  /** Label do menu */
  label: string;
  /** Rota/href */
  href: string;
  /** Ícone */
  icon?: string;
  /** Sub-itens */
  children?: NavItem[];
  /** Requer autenticação? */
  requiresAuth?: boolean;
  /** Roles permitidas */
  allowedRoles?: User["role"][];
}

// ============================================
// NOTIFICAÇÕES
// ============================================

/**
 * Notificação do sistema
 */
export interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  createdAt: string;
}

// ============================================
// STATE MANAGEMENT
// ============================================

/**
 * Estado de uma requisição
 */
export interface RequestState<T> {
  /** Dados carregados */
  data: T | null;
  /** Está carregando? */
  isLoading: boolean;
  /** Erro (se houver) */
  error: ApiError | null;
  /** Sucesso na operação? */
  isSuccess: boolean;
  /** Timestamp do último fetch */
  lastFetch?: string;
}

/**
 * Estado de formulário
 */
export interface FormState<T> {
  /** Valores do formulário */
  values: T;
  /** Erros de validação */
  errors: Partial<Record<keyof T, string>>;
  /** Campo sendo tocado */
  touched: Partial<Record<keyof T, boolean>>;
  /** Está submetendo? */
  isSubmitting: boolean;
  /** Sucesso na submissão? */
  isSuccess: boolean;
}

// ============================================
// PAGINAÇÃO STATE
// ============================================

/**
 * Estado de paginação
 */
export interface PaginationState {
  currentPage: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// ============================================
// METADATA
// ============================================

/**
 * Metadata da página
 */
export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

// ============================================
// UTILITY TYPES
// ============================================

/**
 * Torna todas as propriedades opcionais recursivamente
 */
export type DeepPartial<T> = T extends object
  ? {
      [P in keyof T]?: DeepPartial<T[P]>;
    }
  : T;

/**
 * Torna todas as propriedades readonly recursivamente
 */
export type DeepReadonly<T> = T extends object
  ? {
      readonly [P in keyof T]: DeepReadonly<T[P]>;
    }
  : T;

/**
 * Extrai valores de um objeto
 */
export type ValueOf<T> = T[keyof T];
