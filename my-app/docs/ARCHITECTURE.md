# 🏗️ Arquitetura Profissional do Projeto

**Status:** ✅ Em Desenvolvimento  
**Versão:** 1.0.0  
**Data:** 2025-11-10

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Estrutura de Diretórios](#estrutura-de-diretórios)
3. [Consumo de API](#consumo-de-api)
4. [Múltiplos Subdomínios](#múltiplos-subdomínios)
5. [Exemplo Completo](#exemplo-completo)
6. [Boas Práticas](#boas-práticas)

---

## 🎯 Visão Geral

A arquitetura é baseada em **camadas bem definidas** para separação de responsabilidades:

```
┌─────────────────────────────────────────┐
│          UI Components                  │
│    (Totalmente Componentizados)         │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Custom Hooks                   │
│   (useAsync, usePagination, etc)        │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Services Layer                 │
│   (userService, productService, etc)    │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          HTTP Client                    │
│ (Interceptadores, Retry, Timeout)       │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          API Backend                    │
│     (REST, GraphQL, Subdomínios)        │
└─────────────────────────────────────────┘
```

---

## 📂 Estrutura de Diretórios

```
app/
├── config/                      # 🔧 Configuração centralizada
│   └── index.ts                 # Todas as constantes
│
├── types/                       # 📘 Tipos TypeScript compartilhados
│   ├── index.ts                 # Todos os tipos
│   └── api.ts                   # Tipos de API (opcional)
│
├── lib/                         # 📚 Utilitários reutilizáveis
│   ├── api/
│   │   ├── http-client.ts       # Cliente HTTP com interceptadores
│   │   └── index.ts             # Export
│   └── utils/
│       ├── validators.ts        # Validadores
│       ├── formatters.ts        # Formatadores
│       └── helpers.ts           # Funções auxiliares
│
├── services/                    # 🔗 Camada de API
│   ├── base.ts                  # Service base (CRUD genérico)
│   ├── user.ts                  # Service de usuários
│   ├── product.ts               # Service de produtos
│   └── index.ts                 # Export todos
│
├── hooks/                       # 🎣 Hooks React customizados
│   ├── useAsync.ts              # Hook para async/await
│   ├── usePagination.ts         # Hook para paginação
│   ├── useAuth.ts               # Hook para autenticação
│   └── index.ts                 # Export
│
├── context/                     # 🌍 Context API
│   ├── auth.tsx                 # Provider de autenticação
│   ├── theme.tsx                # Provider de tema
│   └── subdomain.tsx            # Provider de subdomínio
│
├── middleware/                  # 🚦 Middleware
│   ├── subdomains.ts            # Middleware de subdomínios
│   ├── auth.ts                  # Middleware de autenticação
│   └── index.ts                 # Export
│
├── api/                         # 🔌 Route Handlers (Next.js)
│   ├── proxy/
│   │   └── [...slug]/           # Proxy para backend
│   ├── auth/
│   │   ├── login/               # Login
│   │   ├── logout/              # Logout
│   │   └── refresh/             # Refresh token
│   └── health/                  # Health check
│
├── components/                  # 🎨 Componentes UI
│   ├── common/
│   ├── form/
│   ├── table/
│   └── ...
│
└── (features)/                  # 📱 Páginas por feature
    ├── (dashboard)/
    ├── (users)/
    └── (products)/
```

---

## 🌐 Consumo de API

### 1. HTTP Client Base

```typescript
// app/lib/api/http-client.ts
import { httpClient } from '@/app/lib/api/http-client';

// GET
const response = await httpClient.get<User>('/users/1');

// POST
const response = await httpClient.post<User>('/users', { name: 'John' });

// Com opções
const response = await httpClient.get('/users', {
  params: { page: 1, limit: 10 },
  timeout: 5000,
  retry: 3,
});
```

### 2. Service Layer

```typescript
// app/services/user.ts
class UserService extends BaseService {
  constructor() {
    super('/users');
  }

  async login(email: string, password: string) {
    return this.post('/login', { email, password });
  }

  async getProfile() {
    return this.get('/me');
  }
}

// Uso
import { userService } from '@/app/services/user';

const response = await userService.getProfile();
```

### 3. Hook para Consumir

```typescript
// app/hooks/useAsync.ts
import { useAsync } from '@/app/hooks/useAsync';
import { userService } from '@/app/services/user';

// Em componente
export default function UsersPage() {
  const { data, isLoading, error } = useAsync(
    () => userService.list(),
    [] // dependências
  );

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;

  return (
    <div>
      {data?.items.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

---

## 🔀 Múltiplos Subdomínios

### Configuração

```typescript
// app/middleware/subdomains.ts
const SUBDOMAIN_CONFIGS = {
  api: {
    name: 'api',
    baseUrl: 'http://localhost:3001',
    features: ['rest', 'graphql'],
  },
  admin: {
    name: 'admin',
    baseUrl: 'http://localhost:3000/admin',
    features: ['dashboard', 'users'],
  },
  app: {
    name: 'app',
    baseUrl: 'http://localhost:3000/app',
    features: ['dashboard', 'profile'],
  },
};
```

### Roteamento por Subdomínio

```bash
# Development (localhost)
http://localhost:3000          # App principal

# Production (múltiplos domínios)
api.example.com                # API Backend
admin.example.com              # Admin Panel
app.example.com                # App usuários
```

### Usar em Componentes

```typescript
'use client';

import { useSubdomain } from '@/app/hooks/useSubdomain';

export default function Component() {
  const { subdomain, config } = useSubdomain();

  return (
    <div>
      <p>Subdomínio: {subdomain || 'principal'}</p>
      <p>Recursos: {config?.features.join(', ')}</p>
    </div>
  );
}
```

---

## 📊 Exemplo Completo: Listar Usuários com Paginação

### 1. Types

```typescript
// app/types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
```

### 2. Service

```typescript
// app/services/user.ts
class UserService extends BaseService {
  async list(page: number = 1, pageSize: number = 10) {
    return this.list<User>({ page, pageSize });
  }
}
```

### 3. Hook

```typescript
// app/hooks/useUsers.ts
export function useUsers(page: number = 1) {
  const { data, isLoading, error } = useAsync(
    () => userService.list(page),
    [page]
  );

  return {
    users: data?.items || [],
    totalPages: data?.totalPages || 0,
    isLoading,
    error,
  };
}
```

### 4. Componente

```typescript
// app/components/users/UserList.tsx
'use client';

import { useState } from 'react';
import { useUsers } from '@/app/hooks/useUsers';
import Pagination from '@/app/components/ui/pagination';

export default function UserList() {
  const [page, setPage] = useState(1);
  const { users, totalPages, isLoading, error } = useUsers(page);

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;

  return (
    <div>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </li>
        ))}
      </ul>
      
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
```

### 5. Página

```typescript
// app/(features)/(users)/page.tsx
import UserList from '@/app/components/users/UserList';
import { CONFIG } from '@/app/config';

export const metadata = {
  title: CONFIG.messages.loading,
  description: 'Lista de usuários',
};

export default function UsersPage() {
  return (
    <main>
      <h1>Usuários</h1>
      <UserList />
    </main>
  );
}
```

---

## ✅ Boas Práticas

### 1. Sempre Usar Services

```typescript
// ❌ RUIM - Direto no componente
const User = () => {
  useEffect(() => {
    fetch('/api/users').then(res => res.json());
  }, []);
};

// ✅ BOM - Através de service
const User = () => {
  const { data } = useAsync(() => userService.list());
};
```

### 2. Tipagem Forte

```typescript
// ❌ RUIM
const [data, setData] = useState(null);

// ✅ BOM
const [data, setData] = useState<User[] | null>(null);
```

### 3. Tratamento de Erro

```typescript
// ✅ BOM
const { data, error } = useAsync(() => userService.list());

if (error?.status === 401) {
  // Redirecionar para login
}
```

### 4. Sem Hardcode

```typescript
// ❌ RUIM
const apiUrl = 'http://localhost:3000/api/users';

// ✅ BOM
const apiUrl = `${CONFIG.api.baseUrl}/users`;
```

### 5. Interceptadores

```typescript
// app/middleware/interceptors.ts
httpClient.addRequestInterceptor((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers!['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

httpClient.addErrorInterceptor((error) => {
  if (error.status === 401) {
    redirectToLogin();
  }
});
```

---

## 🚀 Iniciar Projeto

```bash
# Instalar dependências
npm install

# Dev com Turbopack
npm run dev

# Lint
npm run lint

# Build
npm run build

# Rodar em produção
npm start
```

---

## 📈 Próximas Etapas

- [ ] Criar hooks de paginação
- [ ] Implementar Context de autenticação
- [ ] Adicionar suporte a cache
- [ ] Configurar Sentry para erros
- [ ] Adicionar testes E2E
- [ ] Setup de documentação (Storybook)
- [ ] GraphQL (opcional)

---

**Criado com ❤️ em Next.js 16 + Turbopack**
