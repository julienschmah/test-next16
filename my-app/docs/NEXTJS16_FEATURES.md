# 🚀 Next.js 16 - Guia Completo de Features

**Data:** October 21, 2025  
**Versão:** 16.0.0  
**Status:** Estável (GA)

---

## 📋 Índice
1. [O que é novo](#o-que-é-novo)
2. [Cache Components](#cache-components)
3. [Turbopack](#turbopack)
4. [Melhorias de Roteamento](#melhorias-de-roteamento)
5. [APIs de Cache](#apis-de-cache)
6. [Breaking Changes](#breaking-changes)
7. [Guia de Migração](#guia-de-migração)
8. [Requisitos Mínimos](#requisitos-mínimos)

---

## 🎯 O que é novo

### Principais Features

| Feature | Status | Descrição |
|---------|--------|-----------|
| **Cache Components** | ✨ Nova | Caching opt-in com `use cache` directive |
| **Turbopack** | ✅ Estável | Bundler padrão, 2-5x builds mais rápidos |
| **Next.js Devtools MCP** | ✨ Nova | Debugging com IA integrada |
| **proxy.ts** | ✨ Nova | Substitui middleware.ts |
| **React Compiler** | ✅ Estável | Memoização automática de componentes |
| **Logging Melhorado** | ✨ Melhorado | Melhor visualização de tempo de compilação |

---

## 💾 Cache Components

### O que é?
Nova forma de fazer caching **explícito e opt-in** usando a diretiva `use cache`.

### Por que?
- Ao contrário de versões anteriores, **tudo é dinâmico por padrão**
- Você decide explicitamente o que cachear
- Completa a história do Partial Pre-Rendering (PPR)

### Como usar?

#### Ativar no Config
```ts
// next.config.ts
const nextConfig = {
  cacheComponents: true,
};

export default nextConfig;
```

#### Usar em Componentes
```tsx
// app/page.tsx
'use cache';

export default function Page() {
  // Este componente será cacheado
  return <div>Conteúdo cacheado</div>;
}
```

#### Usar em Funções
```tsx
'use cache';

export async function fetchPosts() {
  // Esta função será cacheada
  const res = await fetch('https://api.example.com/posts');
  return res.json();
}
```

### Caching + Suspense (PPR)

Combina caching estático com conteúdo dinâmico:

```tsx
'use cache';

export default function Page() {
  return (
    <div>
      {/* Parte cacheada */}
      <Header />
      
      {/* Parte dinâmica */}
      <Suspense fallback={<div>Carregando...</div>}>
        <DynamicContent />
      </Suspense>
    </div>
  );
}
```

### Benefícios
✅ **Explícito** - Sabe exatamente o que está sendo cacheado  
✅ **Flexível** - Combinação de estático + dinâmico  
✅ **Otimizado** - Melhor performance sem sacrificar UX  
✅ **PPR completo** - Partial Pre-Rendering totalmente funcional  

---

## ⚡ Turbopack

### Status: Estável 🎉

O Turbopack é agora o bundler **padrão** para todos os projetos Next.js 16.

### Performance

**Comparado a Webpack:**
- **2-5x builds de produção mais rápidos**
- **Até 10x Fast Refresh mais rápido**
- **Startup significativamente mais rápido**

### Adoção Atual
- **50%+ sessões de desenvolvimento** em Next.js 15.3+
- **20% de builds de produção** em Next.js 15.3+

### Como usar?

**Automático** - Nenhuma configuração necessária no Next.js 16 ✨

```ts
// next.config.ts - Turbopack é padrão
export default {}; // Pronto para usar!
```

### Voltar para Webpack (se necessário)

```bash
# Dev
npm run dev -- --webpack

# Build
npm run build -- --webpack
```

### Cache do Sistema de Arquivos (Beta)

Ainda mais rápido em reinicializações:

```ts
// next.config.ts
const nextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;
```

**Benefícios:**
- Armazena compilação entre execuções
- Ideal para grandes projetos
- Melhora significativa em rebuild

### React Compiler Support (Estável)

O React Compiler agora é estável no Next.js 16.

```ts
// next.config.ts
const nextConfig = {
  reactCompiler: true,
};

export default nextConfig;
```

**Instalar plugin:**
```bash
npm install babel-plugin-react-compiler@latest
```

**O que faz:**
- ✅ Memoiza automaticamente componentes
- ✅ Reduz re-renders desnecessários
- ✅ Zero mudanças de código manual
- ⚠️ Aumenta tempo de compilação (usa Babel)

---

## 🛣️ Melhorias de Roteamento

### 1. Desduplicação de Layout

**Antes:** Múltiplas URLs com layout compartilhado = múltiplos downloads do layout

**Depois:** Uma única vez!

```tsx
// Exemplo: Página com 50 links de produtos
// Layout agora é baixado UMA VEZ em vez de 50

export default function ProductPage() {
  return (
    <div>
      {products.map(product => (
        <Link href={`/product/${product.id}`}>
          {product.name}
        </Link>
      ))}
    </div>
  );
}
```

**Resultado:** 🚀 Redução drástica de transferência de rede

### 2. Prefetch Incremental

Smart prefetching que:
- ✅ Cancela solicitações quando link sai da viewport
- ✅ Prioriza hover/re-entry
- ✅ Reprefetch quando dados são invalidados
- ✅ Funciona com Cache Components

```tsx
// Automático - sem código extra necessário!
<Link href="/products">
  Products
</Link>
```

**Trade-off:**
- Mais solicitações individuais ✓
- Mas tamanho total muito menor ✓

---

## 🔄 APIs de Cache Melhoradas

### 1. `revalidateTag()` - Atualizado

**Mudança:** Agora requer perfil `cacheLife` como segundo argumento

```ts
// ✅ Novo (com SWR - Stale While Revalidate)
import { revalidateTag } from 'next/cache';

revalidateTag('blog-posts', 'max');        // Revalidação em background
revalidateTag('news-feed', 'hours');       // Horas
revalidateTag('analytics', 'days');        // Dias
revalidateTag('products', { revalidate: 3600 }); // Custom

// ❌ Antigo (depreciado)
revalidateTag('blog-posts');
```

**Perfis embutidos:**
- `'max'` - Recomendado para maioria dos casos
- `'hours'` - A cada poucas horas
- `'days'` - A cada dias

**Quando usar:**
- Conteúdo estático que tolera eventual consistência
- Background revalidation (usuário vê cache imediatamente)

### 2. `updateTag()` - Novo ⭐

**Novo:** Fornece semântica "read-your-writes"

```ts
'use server';

import { updateTag } from 'next/cache';

export async function updateUserProfile(userId: string, profile: Profile) {
  // Atualiza banco de dados
  await db.users.update(userId, profile);
  
  // Expira cache E IMEDIATAMENTE lê dados frescos
  updateTag(`user-${userId}`);
}
```

**Quando usar:**
- Formulários
- Configurações de usuário
- Qualquer fluxo onde usuário espera ver mudança IMEDIATAMENTE

### 3. `refresh()` - Novo ⭐

**Novo:** Atualiza APENAS dados não cacheados

```ts
'use server';

import { refresh } from 'next/cache';

export async function markNotificationAsRead(notificationId: string) {
  // Marca notificação como lida
  await db.notifications.markAsRead(notificationId);
  
  // Atualiza dados não cacheados (ex: contagem no header)
  // NÃO toca em nada do cache
  refresh();
}
```

**Quando usar:**
- Notificações
- Contadores
- Status em tempo real
- Mantém cache rápido enquanto atualiza dados dinâmicos

### Fluxo de Decisão

```
Qual API usar?

├─ Dados estáticos que podem ser obsoletos?
│  └─ revalidateTag(tag, 'max') ✓
│
├─ Usuário fez alteração e quer ver IMEDIATAMENTE?
│  └─ updateTag(tag) ✓
│
└─ Dados não cacheados que precisam atualizar?
   └─ refresh() ✓
```

---

## 🆕 proxy.ts (Substitui middleware.ts)

### Mudança: middleware.ts → proxy.ts

**Razão:**
- Nomes mais claros
- Limites de rede explícitos
- Runtime único (Node.js)

### Como migrar

**Antes (middleware.ts):**
```ts
// middleware.ts
export function middleware(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url));
}

export const config = {
  matcher: ['/admin/:path*'],
};
```

**Depois (proxy.ts):**
```ts
// proxy.ts
export default function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/home', request.url));
}
```

### Status
- ⚠️ `middleware.ts` ainda funciona mas é **depreciado**
- ❌ Será removido em versão futura
- ✅ Use `proxy.ts` para novos projetos

---

## 🆕 Next.js Devtools MCP

### O que é?

Model Context Protocol integrado para **debugging com IA**.

### Capacidades

O Devtools fornece ao AI:
- ✅ Conhecimento Next.js (roteamento, cache, rendering)
- ✅ Logs unificados (browser + server)
- ✅ Stack traces automáticos
- ✅ Contexto de página ativa

### Benefícios

- 🤖 Diagnostica problemas automaticamente
- 💡 Explica comportamento
- 🔧 Sugere fixes
- 🎯 Direto no seu workflow

---

## 📊 Logging Melhorado

### Dev Logs

Agora mostra **onde o tempo é gasto**:

```
▲ Next.js 16 (Turbopack)

✓ Compilado com sucesso em 615ms
  ├─ Compile: 200ms (Roteamento + compilação)
  ├─ Render: 300ms (Execução + React rendering)
  └─ Other: 115ms

✓ TypeScript finalizado em 1114ms
✓ Coletando dados de página em 208ms
✓ Gerando páginas estáticas em 239ms
✓ Finalizando otimização em 5ms
```

### Build Logs

Detalhado e com timing:

```
▲ Next.js 16

✓ Compilado com sucesso
✓ TypeScript validado
✓ Páginas geradas
✓ Otimizações aplicadas
```

---

## ⚠️ Breaking Changes

### Versão Requisitos

| Requisito | Antes | Agora |
|-----------|-------|-------|
| **Node.js** | 18.17+ | **20.9+** |
| **TypeScript** | 4.5+ | **5.1+** |
| **Chrome** | 91+ | **111+** |
| **Edge** | 91+ | **111+** |
| **Firefox** | 88+ | **111+** |
| **Safari** | 14.1+ | **16.4+** |

### Removidos

#### 1. Suporte AMP ❌
```ts
// ❌ Removido
export const config = { amp: true };
import { useAmp } from 'next/amp';
```

#### 2. `next lint` ❌
```bash
# ❌ Antes funcionava
next build  # executava lint

# ✅ Agora use
npm run eslint .
# ou
biome check .
```

**Codemod disponível:**
```bash
npx @next/codemod@canary next-lint-to-eslint-cli
```

#### 3. Runtime Configs ❌
```ts
// ❌ Removido
serverRuntimeConfig
publicRuntimeConfig

// ✅ Use variáveis de ambiente
process.env.NEXT_PUBLIC_*
```

#### 4. Experimental PPR ❌
```ts
// ❌ Antigo
export const experimental_ppr = true;

// ✅ Novo (Cache Components)
export default {}; // já é default
```

#### 5. Dev Indicators ❌
```ts
// ❌ Removido
const nextConfig = {
  devIndicators: {
    appIsrStatus: true,
    buildActivity: true,
  },
};
```

#### 6. Params Síncronos ❌
```ts
// ❌ Antigo (síncrono)
export default function Page({ params }) {
  return <div>{params.id}</div>;
}

// ✅ Novo (assíncrono)
export default async function Page({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  return <div>{id}</div>;
}
```

---

## 📝 Mudanças de Comportamento

### 1. Turbopack como Padrão
```bash
# ✅ Automático no Next.js 16
npm run dev

# ❌ Para usar webpack
npm run dev -- --webpack
```

### 2. Image Cache TTL
```
Antes: 60 segundos
Depois: 4 horas (14400)
Razão: Reduz custos de revalidação
```

### 3. Image Sizes Padrão
```
Antes: 16 tamanhos padrão
Depois: Removido (apenas 4,2% dos projetos usava)
Resultado: Menor srcset, menos variações de API
```

### 4. Image Qualities Padrão
```
Antes: [1..100]
Depois: [75]
Nota: Qualidade é coagida ao valor mais próximo
```

### 5. Local IP Bloqueado
```ts
// ✅ Novo padrão: bloqueado
// Configurar para permitir apenas em dev:
const nextConfig = {
  images: {
    dangerouslyAllowLocalIP: true, // apenas para privado
  },
};
```

### 6. Image Redirects Limitados
```
Antes: Ilimitado
Depois: 3 máximo
Razão: Segurança

// Mudar se necessário:
images: {
  maximumRedirects: 0, // desabilitar ou aumentar
}
```

### 7. ESLint Flat Config
```ts
// ✅ Novo padrão: ESLint 10+ Flat Config
export default [
  {
    plugins: {
      '@next/next': require('@next/eslint-plugin-next'),
    },
  },
];
```

### 8. Scroll Behavior Remover
```
Antes: scroll-behavior: smooth automático
Depois: Manual - adicione ao HTML

// ✅ Para ativar:
<html data-scroll-behavior="smooth">
```

### 9. Parallel Routes - default.js Obrigatório
```ts
// ❌ Antes: opcional
app/@modal/page.tsx

// ✅ Agora: obrigatório
app/@modal/default.js // deve existir ou erro!

// default.js pode:
export default function Default() {
  return null;
  // ou
  notFound();
}
```

### 10. Sass Loader Atualizado
```
Antes: Node Sass
Depois: Dart Sass v16
Suporte: Sintaxe Sass moderna + novos recursos
```

---

## 🔄 Guia de Migração

### Passo 1: Atualizar Dependências

```bash
# Upgrade automático (recomendado)
npx @next/codemod@canary upgrade latest

# Ou manual
npm install next@latest react@latest react-dom@latest
npm install --save-dev typescript@5.1 @types/node@latest
```

### Passo 2: Verificar Node.js e TypeScript

```bash
# Node.js
node --version  # deve ser 20.9+

# TypeScript
npm list typescript  # deve ser 5.1+
```

### Passo 3: Migrar middleware.ts → proxy.ts

```bash
# Renomear arquivo
mv app/middleware.ts app/proxy.ts

# Atualizar exportação
# export function middleware() 
# →
# export default function proxy()
```

### Passo 4: Atualizar Async Params

```tsx
// ❌ Antes
export default function Page({ params }) {
  console.log(params.id);
}

// ✅ Depois
export default async function Page({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  console.log(id);
}
```

### Passo 5: Atualizar revalidateTag()

```ts
// ❌ Antes
revalidateTag('posts');

// ✅ Depois
revalidateTag('posts', 'max');
```

### Passo 6: Adicionar parallel/default.js

Se usar rotas paralelas:

```ts
// app/@modal/default.tsx
export default function Default() {
  return null;
}
```

### Passo 7: Testar Tudo

```bash
# Dev
npm run dev

# Build
npm run build

# Tests
npm test
```

---

## 📋 Requisitos Mínimos

### Sistema

| Requisito | Versão |
|-----------|--------|
| **Node.js** | 20.9.0+ (LTS) |
| **npm** | 9.0.0+ |
| **OS** | Windows, macOS, Linux |

### Linguagens

| Linguagem | Versão |
|-----------|--------|
| **TypeScript** | 5.1.0+ |
| **JavaScript** | ES2020+ |

### Navegadores

| Navegador | Versão |
|-----------|--------|
| **Chrome** | 111+ |
| **Edge** | 111+ |
| **Firefox** | 111+ |
| **Safari** | 16.4+ |

---

## 🚀 Novo Projeto

Para começar com tudo do Next.js 16:

```bash
# Criar novo projeto
npx create-next-app@latest my-app

# Já vem com:
✅ Next.js 16
✅ Turbopack (padrão)
✅ App Router
✅ TypeScript (first)
✅ Tailwind CSS
✅ ESLint

# Start
cd my-app
npm run dev
```

---

## 📚 Recursos Adicionais

- [Documentação Next.js 16](https://nextjs.org/docs)
- [Upgrade Guide Completo](https://nextjs.org/docs/upgrading)
- [RFC Build Adapters](https://github.com/vercel/next.js/discussions/build-adapters)
- [Next.js Conf 2025](https://nextconf.com)

---

## 🎯 Resumo das Principais Mudanças

### Para Developers ⚡
1. ✅ Turbopack é agora **padrão** (2-5x mais rápido)
2. ✅ Caching é **opt-in** com `use cache`
3. ✅ React Compiler **estável** (memoização automática)
4. ✅ Logging **melhorado** (tempo detalhado)

### Para DevOps 🔧
1. ✅ Node.js 20.9+ obrigatório
2. ✅ TypeScript 5.1+ obrigatório
3. ✅ proxy.ts substitui middleware.ts
4. ✅ Parallel routes precisam default.js

### Para Usuários 🚀
1. ✅ Performance **2-5x melhor**
2. ✅ Fast Refresh **até 10x mais rápido**
3. ✅ UX mantido/melhorado

---

## 💬 Feedback e Suporte

- 🐛 [GitHub Issues](https://github.com/vercel/next.js/issues)
- 💬 [GitHub Discussions](https://github.com/vercel/next.js/discussions)
- 💙 [Discord Community](https://discord.gg/nextjs)

---

**Criado:** 2025-11-10  
**Baseado em:** Next.js 16 Official Release  
**Status:** ✅ Production Ready
