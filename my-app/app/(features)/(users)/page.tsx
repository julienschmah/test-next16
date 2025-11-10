import type { Metadata } from 'next';
import { UserListContainer } from './components/UserListContainer';

export const metadata: Metadata = {
  title: 'Usuários | Dashboard',
  description: 'Gerenciar usuários do sistema',
};

/**
 * Página de listagem de usuários
 * 
 * Exemplo end-to-end que demonstra:
 * - Consumo de API via Service
 * - Hooks customizados (useAsync)
 * - Componentes reutilizáveis (UserCard, Pagination)
 * - Tipagem TypeScript completa
 * - Sem hardcoding (tudo via CONFIG)
 */
export default function UsersPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <UserListContainer />
      </div>
    </div>
  );
}
