'use client';

import { useAuth } from '@/app/hooks';
import { CONFIG } from '@/app/config';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

/**
 * Página de login - Exemplo de autenticação
 * 
 * Demonstra:
 * - Uso do hook useAuth
 * - Consumo de userService.login()
 * - Tratamento de erros
 * - Redirecionamento após login
 */
export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      await login({ email, password });
      // Se login foi bem-sucedido, redirecionar
      router.push(CONFIG.routes.dashboard);
    } catch (err) {
      // Erro já será exibido no estado
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Login
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Faça login para acessar sua conta
          </p>
        </div>

        {/* Erro */}
        {error && (
          <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4 border border-red-200 dark:border-red-900">
            <p className="text-sm text-red-800 dark:text-red-200">
              ❌ {error instanceof Error ? error.message : 'Erro ao fazer login'}
            </p>
          </div>
        )}

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue="user@example.com"
              className={`
                mt-1 block w-full
                rounded-md
                border border-gray-300
                dark:border-slate-600
                bg-white
                dark:bg-slate-800
                px-3 py-2
                text-gray-900
                dark:text-white
                placeholder-gray-400
                dark:placeholder-gray-500
                focus:outline-none
                focus:ring-2
                focus:ring-${CONFIG.theme.primary[500]}
                focus:border-${CONFIG.theme.primary[500]}
              `}
            />
          </div>

          {/* Senha */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              defaultValue="password123"
              className={`
                mt-1 block w-full
                rounded-md
                border border-gray-300
                dark:border-slate-600
                bg-white
                dark:bg-slate-800
                px-3 py-2
                text-gray-900
                dark:text-white
                placeholder-gray-400
                dark:placeholder-gray-500
                focus:outline-none
                focus:ring-2
                focus:ring-${CONFIG.theme.primary[500]}
                focus:border-${CONFIG.theme.primary[500]}
              `}
            />
          </div>

          {/* Botão Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className={`
              w-full
              rounded-md
              py-2 px-4
              font-semibold
              text-white
              transition-colors duration-200
              ${isLoading
                ? `bg-${CONFIG.theme.primary[400]} cursor-not-allowed`
                : `bg-${CONFIG.theme.primary[600]} hover:bg-${CONFIG.theme.primary[700]}`
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Fazendo login...
              </span>
            ) : (
              'Fazer Login'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Não tem conta?{' '}
          <Link
            href="/auth/signup"
            className={`text-${CONFIG.theme.primary[600]} dark:text-${CONFIG.theme.primary[400]} hover:underline font-medium`}
          >
            Cadastre-se
          </Link>
        </p>

        {/* Dica de Desenvolvimento */}
        <div className="rounded-md bg-blue-50 dark:bg-blue-900/20 p-4 border border-blue-200 dark:border-blue-900">
          <p className="text-xs text-blue-800 dark:text-blue-200">
            💡 <strong>Dica:</strong> Para desenvolvimento, use email: <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">user@example.com</code> e senha: <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">password123</code>
          </p>
        </div>
      </div>
    </div>
  );
}
