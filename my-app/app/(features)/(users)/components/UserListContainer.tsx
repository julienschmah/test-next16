'use client';

import { useState } from 'react';
import type { User } from '@/app/types';
import { useAsync } from '@/app/hooks';
import { userService } from '@/app/services';
import { CONFIG } from '@/app/config';
import { UserCard } from './UserCard';
import { Pagination } from './Pagination';

/**
 * Componente de listagem de usuários com paginação
 * 
 * Demonstra:
 * - Uso de useAsync para data fetching
 * - Consumo de userService.list()
 * - Paginação com CONFIG
 * - Tipagem TypeScript completa
 * - Sem hardcoding
 * 
 * @example
 * ```tsx
 * <UserListContainer />
 * ```
 */
export function UserListContainer() {
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Buscar dados com paginação
  const { data: apiResponse, isLoading, error } = useAsync(
    () =>
      userService.list({
        page,
        pageSize: CONFIG.pagination.pageSize,
      }),
    [page]
  );

  // Extrair dados da resposta (que é ApiResponse<PaginatedResponse<User>>)
  const response = apiResponse?.data;
  const users = (response?.items as User[]) ?? [];
  const totalPages = response?.totalPages ?? 0;
  const total = response?.total ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
            Usuários
          </h1>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            Total de {total} usuário{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Botões de ação */}
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className={`
            inline-flex items-center
            px-4 py-2
            rounded-md
            font-medium
            text-white
            bg-${CONFIG.theme.primary[600]}
            hover:bg-${CONFIG.theme.primary[700]}
            transition-colors duration-200
            dark:bg-${CONFIG.theme.primary[500]}
            dark:hover:bg-${CONFIG.theme.primary[600]}
          `}>
            + Novo Usuário
          </button>
        </div>
      </div>

      {/* Estado de Carregamento */}
      {isLoading && (
        <div className="flex justify-center items-center h-64">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            <p className="text-gray-600 dark:text-gray-300">Carregando usuários...</p>
          </div>
        </div>
      )}

      {/* Estado de Erro */}
      {error && !isLoading && (
        <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4 border border-red-200 dark:border-red-900">
          <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
            ❌ Erro ao carregar usuários
          </h3>
          <p className="mt-2 text-sm text-red-700 dark:text-red-300">
            {error instanceof Error ? error.message : 'Erro desconhecido'}
          </p>
          <button
            onClick={() => setPage(1)}
            className="mt-3 text-sm font-medium text-red-700 dark:text-red-300 hover:underline"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Lista Vazia */}
      {!isLoading && !error && users.length === 0 && (
        <div className="text-center py-12 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
          <svg
            className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
            Nenhum usuário encontrado
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Comece adicionando um novo usuário ao sistema.
          </p>
        </div>
      )}

      {/* Grid de Usuários */}
      {!isLoading && !error && users.length > 0 && (
        <>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {users.map((user: User) => (
              <UserCard
                key={user.id}
                user={user}
                onSelect={setSelectedUser}
                isSelected={selectedUser?.id === user.id}
              />
            ))}
          </div>

          {/* Paginação */}
          {totalPages > 1 && (
            <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
              <Pagination
                current={page}
                total={total}
                pageSize={CONFIG.pagination.pageSize}
                onPageChange={setPage}
                isLoading={isLoading}
              />
            </div>
          )}
        </>
      )}

      {/* Painel Lateral - Detalhes do Usuário Selecionado */}
      {selectedUser && (
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Detalhes do Usuário
            </h2>
            <button
              onClick={() => setSelectedUser(null)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ✕
            </button>
          </div>

          <dl className="grid gap-4">
            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Nome
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {selectedUser.name}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Email
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {selectedUser.email}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Função
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-white capitalize">
                {selectedUser.role}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Status
              </dt>
              <dd className="mt-1">
                <span
                  className={`
                    inline-flex items-center
                    px-2.5 py-0.5
                    rounded-full
                    text-xs font-medium
                    ${selectedUser.isActive
                      ? `bg-${CONFIG.theme.success[100]} text-${CONFIG.theme.success[700]}`
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                    }
                  `}
                >
                  {selectedUser.isActive ? '✓ Ativo' : '✗ Inativo'}
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Criado em
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {new Date(selectedUser.createdAt).toLocaleDateString('pt-BR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </dd>
            </div>

            <div className="pt-4 mt-4 border-t border-gray-200 dark:border-slate-700">
              <div className="flex gap-2">
                <button className={`
                  flex-1
                  inline-flex items-center justify-center
                  px-3 py-2
                  rounded-md
                  text-sm font-medium
                  text-white
                  bg-${CONFIG.theme.primary[600]}
                  hover:bg-${CONFIG.theme.primary[700]}
                  transition-colors duration-200
                `}>
                  ✎ Editar
                </button>
                <button className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-md text-sm font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-200">
                  🗑️ Excluir
                </button>
              </div>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
