'use client';

import type { User } from '@/app/types';
import { CONFIG } from '@/app/config';
import Image from 'next/image';

interface UserCardProps {
  user: User;
  onSelect?: (user: User) => void;
  isSelected?: boolean;
}

/**
 * Componente para exibir informações de um usuário em formato de card
 * 
 * @example
 * ```tsx
 * <UserCard 
 *   user={user} 
 *   onSelect={handleSelect}
 *   isSelected={selectedId === user.id}
 * />
 * ```
 */
export function UserCard({
  user,
  onSelect,
  isSelected = false,
}: UserCardProps) {
  const handleClick = () => {
    onSelect?.(user);
  };

  const bgColor = isSelected
    ? CONFIG.theme.primary[100]
    : 'bg-white';

  const borderColor = isSelected
    ? `border-2 border-${CONFIG.theme.primary[500]}`
    : 'border border-gray-200';

  return (
    <div
      onClick={handleClick}
      className={`
        p-${CONFIG.spacing.md}
        rounded-lg
        ${bgColor}
        ${borderColor}
        shadow-sm
        hover:shadow-md
        transition-all
        duration-200
        cursor-pointer
        dark:bg-slate-800
        dark:border-slate-700
      `}
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative w-12 h-12 flex-shrink-0">
          {user.avatar ? (
            <Image
              src={user.avatar}
              alt={user.name}
              fill
              className="rounded-full object-cover"
            />
          ) : (
            <div className={`
              w-full h-full
              rounded-full
              bg-${CONFIG.theme.primary[200]}
              flex items-center justify-center
              text-sm font-semibold
              text-${CONFIG.theme.primary[700]}
            `}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Informações */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            {user.name}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {user.email}
          </p>
        </div>

        {/* Badge de Status */}
        <div>
          {user.isActive ? (
            <span className={`
              inline-flex items-center
              px-2.5 py-0.5
              rounded-full
              text-xs font-medium
              bg-${CONFIG.theme.success[100]}
              text-${CONFIG.theme.success[700]}
            `}>
              Ativo
            </span>
          ) : (
            <span className={`
              inline-flex items-center
              px-2.5 py-0.5
              rounded-full
              text-xs font-medium
              bg-gray-100
              text-gray-700
              dark:bg-gray-700
              dark:text-gray-300
            `}>
              Inativo
            </span>
          )}
        </div>
      </div>

      {/* Rodapé com data */}
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Criado em {new Date(user.createdAt).toLocaleDateString('pt-BR')}
        </p>
      </div>
    </div>
  );
}
