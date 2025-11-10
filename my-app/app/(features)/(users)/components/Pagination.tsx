interface PaginationProps {
  current: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

/**
 * Componente de paginação reutilizável
 * 
 * @example
 * ```tsx
 * <Pagination
 *   current={page}
 *   total={100}
 *   pageSize={10}
 *   onPageChange={setPage}
 *   isLoading={loading}
 * />
 * ```
 */
export function Pagination({
  current,
  total,
  pageSize,
  onPageChange,
  isLoading = false,
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  const canGoPrevious = current > 1;
  const canGoNext = current < totalPages;

  const handlePrevious = () => {
    if (canGoPrevious && !isLoading) {
      onPageChange(current - 1);
    }
  };

  const handleNext = () => {
    if (canGoNext && !isLoading) {
      onPageChange(current + 1);
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-slate-700">
      <div className="flex-1">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Mostrando{' '}
          <span className="font-medium">{(current - 1) * pageSize + 1}</span>
          {' '}até{' '}
          <span className="font-medium">
            {Math.min(current * pageSize, total)}
          </span>
          {' '}de{' '}
          <span className="font-medium">{total}</span>
          {' '}resultados
        </p>
      </div>

      <div className="flex gap-2">
        {/* Botão Anterior */}
        <button
          onClick={handlePrevious}
          disabled={!canGoPrevious || isLoading}
          className={`
            inline-flex items-center
            px-3 py-2
            rounded-md
            text-sm font-medium
            transition-colors duration-200
            ${canGoPrevious && !isLoading
              ? `
                bg-white
                text-gray-700
                border border-gray-300
                hover:bg-gray-50
                dark:bg-slate-800
                dark:text-gray-300
                dark:border-slate-600
                dark:hover:bg-slate-700
              `
              : `
                bg-gray-50
                text-gray-400
                border border-gray-200
                cursor-not-allowed
                dark:bg-slate-900
                dark:border-slate-700
              `
            }
          `}
        >
          ← Anterior
        </button>

        {/* Informação de Página */}
        <div className={`
          inline-flex items-center
          px-3 py-2
          rounded-md
          bg-gray-100
          dark:bg-slate-800
          text-sm font-medium
          text-gray-700
          dark:text-gray-300
        `}>
          Página {current} de {totalPages}
        </div>

        {/* Botão Próximo */}
        <button
          onClick={handleNext}
          disabled={!canGoNext || isLoading}
          className={`
            inline-flex items-center
            px-3 py-2
            rounded-md
            text-sm font-medium
            transition-colors duration-200
            ${canGoNext && !isLoading
              ? `
                bg-white
                text-gray-700
                border border-gray-300
                hover:bg-gray-50
                dark:bg-slate-800
                dark:text-gray-300
                dark:border-slate-600
                dark:hover:bg-slate-700
              `
              : `
                bg-gray-50
                text-gray-400
                border border-gray-200
                cursor-not-allowed
                dark:bg-slate-900
                dark:border-slate-700
              `
            }
          `}
        >
          Próximo →
        </button>
      </div>
    </div>
  );
}
