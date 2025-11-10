import { redirect } from 'next/navigation';

/**
 * Página inicial redireciona automaticamente para login
 * 
 * Toda vez que um usuário acessa "/", ele será redirecionado para a página de login
 */
export default function Home() {
  redirect('/(features)/(auth)/login');
}
