import SignInForm from '@/app/components/auth/SignInForm';

export const metadata = {
  title: 'Entrar - Sua App',
  description: 'Faça login para acessar sua conta',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gray-100 relative overflow-hidden">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-300 rounded-xl mb-6">
            <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-gray-600 text-lg font-medium">Logo / Imagem</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center w-full px-4 py-8 bg-white">
        <div className="w-full max-w-sm">
          <SignInForm />
        </div>
      </div>
    </div>
  );
}