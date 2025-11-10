import DashboardDisplay from '@/app/components/dashboard/DashboardDisplay';

/**
 * Página do Dashboard - Visualização personalizada de gráficos
 *
 * Exibe apenas os gráficos que foram selecionados nas configurações
 * Reutiliza:
 * - DashboardDisplay (conteúdo com gráficos dinâmicos)
 * - Recharts (biblioteca de gráficos)
 */
export const metadata = {
  title: 'Dashboard - Sua App',
  description: 'Seu painel de controle personalizado',
};

export default function DashboardPage() {
  return <DashboardDisplay />;
}
