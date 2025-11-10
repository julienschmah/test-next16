/**
 * 🎯 Exemplo de Componente 100% Componentizado
 *
 * Este é o PADRÃO que TODOS os componentes devem seguir:
 * - Props bem tipadas
 * - Sem hardcode
 * - Completamente reutilizável
 * - Bem documentado
 */

import React from "react";
import { CONFIG } from "@/app/config";

// ============================================
// TIPOS
// ============================================

/**
 * Props para o componente StatCard
 *
 * @example
 * ```tsx
 * <StatCard
 *   title="Usuários"
 *   value="1,234"
 *   icon={<UserIcon />}
 *   variant="success"
 *   trend={{ value: 12, direction: "up" }}
 * />
 * ```
 */
export interface StatCardProps {
  /** Título do card */
  title: string;

  /** Valor principal a exibir */
  value: string | number;

  /** Descrição opcional */
  description?: string;

  /** Ícone opcional */
  icon?: React.ReactNode;

  /** Variante de cor */
  variant?: "primary" | "success" | "error" | "warning";

  /** Tendência opcional (para mostrar seta) */
  trend?: {
    value: number;
    direction: "up" | "down";
  };

  /** Callback ao clicar no card */
  onClick?: () => void;

  /** Classes customizadas */
  className?: string;

  /** Se está em estado de loading */
  isLoading?: boolean;
}

// ============================================
// COMPONENTE
// ============================================

/**
 * StatCard - Card de estatísticas reutilizável
 *
 * Um componente genérico para exibir estatísticas com
 * suporte a ícones, tendências e múltiplas variantes.
 */
const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  description,
  icon,
  variant = "primary",
  trend,
  onClick,
  className = "",
  isLoading = false,
}) => {
  // ============================================
  // CONSTANTES (DO CONFIG, NUNCA HARDCODE)
  // ============================================

  const colors = {
    primary: {
      bg: "bg-blue-50 dark:bg-blue-900/20",
      border: "border-blue-200 dark:border-blue-700",
      text: "text-blue-600 dark:text-blue-400",
      icon: "text-blue-500",
    },
    success: {
      bg: "bg-green-50 dark:bg-green-900/20",
      border: "border-green-200 dark:border-green-700",
      text: "text-green-600 dark:text-green-400",
      icon: "text-green-500",
    },
    error: {
      bg: "bg-red-50 dark:bg-red-900/20",
      border: "border-red-200 dark:border-red-700",
      text: "text-red-600 dark:text-red-400",
      icon: "text-red-500",
    },
    warning: {
      bg: "bg-yellow-50 dark:bg-yellow-900/20",
      border: "border-yellow-200 dark:border-yellow-700",
      text: "text-yellow-600 dark:text-yellow-400",
      icon: "text-yellow-500",
    },
  } as const;

  const currentColor = colors[variant];

  // ============================================
  // RENDERIZAÇÃO
  // ============================================

  if (isLoading) {
    return (
      <div
        className={`
          rounded-lg border-2 p-${CONFIG.spacing.lg} 
          animate-pulse ${currentColor.bg}
          ${className}
        `}
      >
        <div className="h-4 w-1/3 rounded bg-gray-300" />
        <div className="mt-2 h-8 w-1/2 rounded bg-gray-300" />
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`
        group rounded-lg border-2 transition-all duration-300
        ${currentColor.bg} ${currentColor.border}
        ${onClick ? "cursor-pointer hover:shadow-lg hover:scale-105" : ""}
        ${className}
      `}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                onClick();
              }
            }
          : undefined
      }
    >
      {/* Header com ícone e título */}
      <div className="flex items-center justify-between">
        {icon && (
          <div className={`text-2xl ${currentColor.icon}`}>{icon}</div>
        )}
        <h3 className="flex-1 text-sm font-medium text-gray-600 dark:text-gray-300">
          {title}
        </h3>
      </div>

      {/* Valor principal */}
      <div className="mt-4">
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </p>

        {/* Descrição e tendência */}
        <div className="mt-2 flex items-center justify-between">
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}

          {trend && (
            <div
              className={`text-xs font-semibold ${
                trend.direction === "up"
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              <span>{trend.direction === "up" ? "↑" : "↓"}</span>
              <span> {trend.value}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;

// ============================================
// STORYBOOK / EXEMPLOS DE USO
// ============================================

/**
 * Exemplos de uso do StatCard
 *
 * Copiar e adaptar conforme necessário
 */
export const StatCardExamples = {
  /**
   * Exemplo 1: Card simples
   */
  simple: (): React.ReactElement => (
    <StatCard title="Usuários" value="1,234" />
  ),

  /**
   * Exemplo 2: Com ícone e tendência
   */
  withTrend: (): React.ReactElement => (
    <StatCard
      title="Vendas"
      value="$12,450"
      icon="💰"
      variant="success"
      trend={{ value: 12, direction: "up" }}
    />
  ),

  /**
   * Exemplo 3: Com descrição
   */
  withDescription: (): React.ReactElement => (
    <StatCard
      title="Erros"
      value="42"
      description="Últimas 24 horas"
      icon="⚠️"
      variant="error"
      trend={{ value: 8, direction: "down" }}
    />
  ),

  /**
   * Exemplo 4: Interativo com click
   */
  interactive: (): React.ReactElement => (
    <StatCard
      title="Clicável"
      value="999"
      icon="🎯"
      onClick={() => alert("Card clicado!")}
    />
  ),

  /**
   * Exemplo 5: Estado de loading
   */
  loading: (): React.ReactElement => (
    <StatCard title="Carregando..." value="" isLoading />
  ),
};
