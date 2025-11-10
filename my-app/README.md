# 🚀 Projeto Next.js 16 - Guia de Inicialização

## ✨ Features

- ✅ **Next.js 16** com Turbopack (2-5x mais rápido)
- ✅ **TypeScript Strict** (sem any)
- ✅ **Arquitetura Profissional** (Services, Hooks, Types)
- ✅ **Consumo de API** com HTTP Client inteligente
- ✅ **Múltiplos Subdomínios** com middleware(proxy)
- ✅ **100% Componentizado** (sem hardcode)
- ✅ **ESLint Flat Config** (ESLint 10+)
- ✅ **Dark Mode Nativo**
- ✅ **Prettier** para formatação
- ✅ **Cache Components** (Next.js 16)
- ✅ **React Compiler** (memoização automática)

---

## 🛠️ Setup Inicial

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Preencher com valores reais
nano .env
```

Variáveis obrigatórias:
- `NEXT_PUBLIC_API_URL` - URL da API
- `NEXTAUTH_SECRET` - Chave para autenticação
- `DATABASE_URL` - String de conexão (se usar banco)

### 3. Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

Acessar em: http://localhost:3000

---

## 📁 Estrutura de Pastas

```
app/
├── config/              # 🔧 Configurações centralizadas
├── types/               # 📘 Tipos TypeScript
├── lib/                 # 📚 Utilidades (API client, helpers)
├── services/            # 🔗 Camada de API
├── hooks/               # 🎣 React Hooks customizados
├── context/             # 🌍 Context API (estado global)
├── middleware/          # 🚦 Middleware (subdomínios, auth)
├── components/          # 🎨 Componentes React
└── (features)/          # 📱 Páginas/Features
```

---

## 🔄 Fluxo de Dados

```
Componente → Hook (useAsync, useAuth) → Service → HTTP Client → API
```

### Exemplo: Listar Usuários

```typescript
// 1. Componente usa o hook
const UserList = () => {
  const { users, isLoading } = useUsers();
  return <div>{users.map(u => <div key={u.id}>{u.name}</div>)}</div>;
};

// 2. Hook chama o service
const useUsers = () => {
  const { data } = useAsync(() => userService.list());
  return { users: data?.items || [] };
};

// 3. Service faz requisição
class UserService extends BaseService {
  list() { return this.get('/users'); }
}

// 4. HTTP Client gerencia requisição
httpClient.get('/users') → Interceptadores → Retry → Timeout → Fetch
```

---

## 🔑 Conceitos Principais

### 1. Services (Camada de API)

```typescript
import { userService } from '@/app/services';

// CRUD genérico (herdado de BaseService)
userService.list({ page: 1, pageSize: 10 });
userService.getById('123');
userService.create({ name: 'John' });
userService.update('123', { name: 'Jane' });
userService.delete('123');

// Métodos customizados
userService.login({ email, password });
userService.getProfile();
```

### 2. Hooks (Lógica React)

```typescript
import { useAsync, useAuth } from '@/app/hooks';

// Dados assincronos
const { data, isLoading, error } = useAsync(() => userService.list());

// Autenticação
const { user, login, logout, isAuthenticated } = useAuth();
```

### 3. HTTP Client (Requisições)

```typescript
import { httpClient } from '@/app/lib/api/http-client';

// Requisições
httpClient.get('/users');
httpClient.post('/users', { name: 'John' });
httpClient.put('/users/1', { name: 'Jane' });
httpClient.delete('/users/1');

// Interceptadores
httpClient.addRequestInterceptor((config) => {
  config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

httpClient.addErrorInterceptor((error) => {
  if (error.status === 401) redirectToLogin();
});
```

### 4. Types (TypeScript)

```typescript
import type { User, ApiResponse, PaginatedResponse } from '@/app/types';

interface MyComponent {
  users: User[];
  isLoading: boolean;
}
```

### 5. Config (Sem Hardcode)

```typescript
import { CONFIG } from '@/app/config';

// Cores
CONFIG.theme.primary[500]

// Espaçamento
CONFIG.spacing.md

// Rotas
CONFIG.routes.auth.login

// Validação
CONFIG.validation.email

// API
CONFIG.api.baseUrl
```

---

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Iniciar servidor dev com Turbopack

# Build
npm run build            # Build para produção
npm start                # Rodar em produção

# Qualidade
npm run lint             # ESLint
npm run lint:fix         # ESLint + Fix automático
npm run format           # Prettier
npm run format:check     # Prettier (verificar)
npm run type-check       # TypeScript

# Combinados
npm run lint && npm run build  # Lint + Build
```

---

## 🔐 Autenticação

### Setup

```typescript
// app/lib/api/setupAuth.ts
import { httpClient } from '@/app/lib/api/http-client';

export function setupAuth() {
  // Token de request
  httpClient.addRequestInterceptor((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  });

  // Tratamento de erro 401
  httpClient.addErrorInterceptor((error) => {
    if (error.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/auth/login';
    }
  });
}
```

### Uso em Componente

```typescript
'use client';

import { useAuth } from '@/app/hooks';
import LoginForm from '@/app/components/auth/LoginForm';

export default function LoginPage() {
  const { login, isLoading, error } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    try {
      await login({ email, password });
      // Redirecionar para dashboard
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error} />
  );
}
```

---

## 🌐 Múltiplos Subdomínios

### Configuração

```typescript
// app/middleware/subdomains.ts
const SUBDOMAIN_CONFIGS = {
  api: { baseUrl: 'http://localhost:3001', features: ['rest'] },
  admin: { baseUrl: 'http://localhost:3000/admin', features: ['dashboard'] },
  app: { baseUrl: 'http://localhost:3000/app', features: ['app'] },
};
```

### URLs de Acesso

```
http://localhost:3000          # App principal
http://api.localhost:3000      # API
http://admin.localhost:3000    # Admin
```

---

## ✅ Boas Práticas

### ✅ Fazer

```typescript
// 1. Usar Services
const { data } = useAsync(() => userService.list());

// 2. Tipagem TypeScript
const users: User[] = [];

// 3. Usar CONFIG
const color = CONFIG.theme.primary[500];

// 4. Componentizar
<UserList users={users} onSelect={handleSelect} />

// 5. Async/Await com try/catch
try {
  await login({ email, password });
} catch (error) {
  console.error(error);
}
```

### ❌ Evitar

```typescript
// 1. Fetch direto no componente
fetch('/api/users').then(res => res.json());

// 2. Sem tipagem
const [data, setData] = useState();

// 3. Valores hardcoded
const color = '#0ea5e9';

// 4. Props soltas (sem componente)
<div onClick={() => console.log('clicado')}>Clique</div>

// 5. Callbacks não tipadas
const handleClick = (e) => { ... }
```

---

## 📚 Documentação

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Arquitetura profissional
- [COMPONENTIZATION_GUIDE.md](./COMPONENTIZATION_GUIDE.md) - Guia de componentização
- [NEXTJS16_FEATURES.md](../NEXTJS16_FEATURES.md) - Features do Next.js 16

---

## 🐛 Troubleshooting

### Porta 3000 já está em uso

```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### ESLint não funciona

```bash
npm run lint:fix
```

### Build falha

```bash
# Limpar cache
rm -rf .next

# Tentar novamente
npm run build
```

---

**Criado com ❤️ em Next.js 16**  
**Última atualização:** 2025-11-10

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
