/**
 * 🎯 Configurações Centralizadas do Projeto
 *
 * Arquivo único com TODAS as constantes, sem hardcode em nenhum lugar
 * Importar: import { CONFIG } from '@/config/index'
 */

// ============================================
// CORES E TEMAS
// ============================================
export const THEME_COLORS = {
  primary: {
    50: "#f0f9ff",
    100: "#e0f2fe",
    200: "#bae6fd",
    300: "#7dd3fc",
    400: "#38bdf8",
    500: "#0ea5e9",
    600: "#0284c7",
    700: "#0369a1",
    800: "#075985",
    900: "#0c3d66",
  },
  success: {
    50: "#f0fdf4",
    100: "#dcfce7",
    200: "#bbf7d0",
    300: "#86efac",
    400: "#4ade80",
    500: "#22c55e",
    600: "#16a34a",
    700: "#15803d",
    800: "#166534",
    900: "#145231",
  },
  error: {
    50: "#fef2f2",
    100: "#fee2e2",
    200: "#fecaca",
    300: "#fca5a5",
    400: "#f87171",
    500: "#ef4444",
    600: "#dc2626",
    700: "#b91c1c",
    800: "#991b1b",
    900: "#7f1d1d",
  },
  warning: {
    50: "#fffbeb",
    100: "#fef3c7",
    200: "#fde68a",
    300: "#fcd34d",
    400: "#fbbf24",
    500: "#f59e0b",
    600: "#d97706",
    700: "#b45309",
    800: "#92400e",
    900: "#78350f",
  },
  gray: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
  },
} as const;

// ============================================
// TIPOGRAFIA
// ============================================
export const TYPOGRAPHY = {
  fontFamily: {
    base: "system-ui, -apple-system, sans-serif",
    mono: '"Fira Code", "Courier New", monospace',
  },
  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "1.875rem", // 30px
    "4xl": "2.25rem", // 36px
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
} as const;

// ============================================
// ESPAÇAMENTO (Escala de 4px)
// ============================================
export const SPACING = {
  xs: "0.25rem", // 4px
  sm: "0.5rem", // 8px
  md: "1rem", // 16px
  lg: "1.5rem", // 24px
  xl: "2rem", // 32px
  "2xl": "2.5rem", // 40px
  "3xl": "3rem", // 48px
  "4xl": "3.5rem", // 56px
} as const;

// ============================================
// BREAKPOINTS (Responsividade)
// ============================================
export const BREAKPOINTS = {
  xs: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ============================================
// Z-INDEX (Camadas)
// ============================================
export const Z_INDEX = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  backdrop: 40,
  modal: 50,
  popover: 60,
  tooltip: 70,
  notification: 80,
} as const;

// ============================================
// ANIMAÇÕES
// ============================================
export const ANIMATIONS = {
  duration: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
  },
  timing: {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
  },
} as const;

// ============================================
// TAMANHOS DE COMPONENTES
// ============================================
export const COMPONENT_SIZES = {
  button: {
    sm: {
      padding: "0.5rem 1rem",
      fontSize: "0.875rem",
    },
    md: {
      padding: "0.75rem 1.25rem",
      fontSize: "1rem",
    },
    lg: {
      padding: "1rem 1.5rem",
      fontSize: "1.125rem",
    },
  },
  input: {
    sm: {
      padding: "0.5rem 0.75rem",
      fontSize: "0.875rem",
      height: "2rem",
    },
    md: {
      padding: "0.75rem 1rem",
      fontSize: "1rem",
      height: "2.5rem",
    },
    lg: {
      padding: "1rem 1.25rem",
      fontSize: "1.125rem",
      height: "3rem",
    },
  },
  badge: {
    sm: {
      padding: "0.25rem 0.5rem",
      fontSize: "0.75rem",
    },
    md: {
      padding: "0.375rem 0.75rem",
      fontSize: "0.875rem",
    },
  },
} as const;

// ============================================
// ROTAS (Navigation)
// ============================================
export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  auth: {
    login: "/auth/login",
    signup: "/auth/signup",
    forgot: "/auth/forgot-password",
  },
  admin: {
    root: "/admin",
    users: "/admin/users",
    settings: "/admin/settings",
  },
  profile: {
    root: "/profile",
    edit: "/profile/edit",
    settings: "/profile/settings",
  },
  notFound: "/404",
  error: "/error",
} as const;

// ============================================
// VALIDAÇÕES
// ============================================
export const VALIDATION = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\d\s\-\(\)]+$/,
  url: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  username: /^[a-zA-Z0-9_-]{3,20}$/,
} as const;

// ============================================
// PAGINAÇÃO
// ============================================
export const PAGINATION = {
  pageSize: 10,
  defaultPageSize: 10,
  pageSizeOptions: [5, 10, 20, 50, 100],
} as const;

// ============================================
// API
// ============================================
export const API_CONFIG = {
  baseUrl: process.env["NEXT_PUBLIC_API_URL"] || "http://localhost:3000/api",
  timeout: 30000, // 30 segundos
  retries: 3,
  retryDelay: 1000, // 1 segundo
} as const;

// ============================================
// FEATURE FLAGS
// ============================================
export const FEATURES = {
  enableAnalytics: process.env["NEXT_PUBLIC_ENABLE_ANALYTICS"] === "true",
  enableDarkMode: true,
  enableNotifications: true,
  enableSocialLogin: process.env["NEXT_PUBLIC_ENABLE_SOCIAL_LOGIN"] === "true",
  enablePWA: process.env["NEXT_PUBLIC_ENABLE_PWA"] === "true",
} as const;

// ============================================
// MENSAGENS
// ============================================
export const MESSAGES = {
  success: {
    save: "Salvo com sucesso!",
    delete: "Deletado com sucesso!",
    create: "Criado com sucesso!",
    update: "Atualizado com sucesso!",
  },
  error: {
    save: "Erro ao salvar",
    delete: "Erro ao deletar",
    create: "Erro ao criar",
    update: "Erro ao atualizar",
    network: "Erro de conexão",
    unknown: "Erro desconhecido",
  },
  validation: {
    required: "Este campo é obrigatório",
    email: "Email inválido",
    password: "Senha muito fraca",
    passwordMismatch: "As senhas não correspondem",
    minLength: (n: number): string => `Mínimo de ${n} caracteres`,
    maxLength: (n: number): string => `Máximo de ${n} caracteres`,
  },
  loading: "Carregando...",
  noData: "Nenhum dado disponível",
} as const;

// ============================================
// DARK MODE
// ============================================
export const DARK_MODE = {
  storageKey: "theme-preference",
  values: {
    light: "light",
    dark: "dark",
    auto: "auto",
  },
} as const;

// ============================================
// MONITORAMENTO (Errors, Analytics, etc)
// ============================================
export const MONITORING = {
  sentryDsn: process.env["NEXT_PUBLIC_SENTRY_DSN"],
  enableSentry: process.env["NEXT_PUBLIC_ENABLE_SENTRY"] === "true",
  environment: process.env["NODE_ENV"],
  version: process.env["NEXT_PUBLIC_APP_VERSION"] || "1.0.0",
} as const;

// ============================================
// EXPORT CONSOLIDADO
// ============================================
export const CONFIG = {
  theme: THEME_COLORS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  breakpoints: BREAKPOINTS,
  zIndex: Z_INDEX,
  animations: ANIMATIONS,
  componentSizes: COMPONENT_SIZES,
  routes: ROUTES,
  validation: VALIDATION,
  pagination: PAGINATION,
  api: API_CONFIG,
  features: FEATURES,
  messages: MESSAGES,
  darkMode: DARK_MODE,
  monitoring: MONITORING,
} as const;

export default CONFIG;
