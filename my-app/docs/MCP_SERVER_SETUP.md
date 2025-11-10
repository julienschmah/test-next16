# 🤖 Next.js 16 MCP Server Setup

## O que é MCP?

**MCP (Model Context Protocol)** é um padrão aberto que permite que agentes de IA e assistentes de codificação interajam com seus aplicativos através de uma interface padronizada.

O Next.js 16+ inclui suporte nativo a MCP, permitindo que agentes acessem recursos internos do seu aplicativo em tempo real.

## ✅ Configuração Concluída

O arquivo `.mcp.json` foi criado na raiz do projeto com a seguinte configuração:

```json
{
  "mcpServers": {
    "next-devtools": {
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    }
  }
}
```

## 🚀 Como Usar

### 1. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

O servidor Next.js iniciará e o `next-devtools-mcp` se conectará automaticamente.

### 2. Conectar o Agente

Seu agente de codificação (GitHub Copilot, Claude, etc.) se conectará automaticamente através do MCP.

### 3. Solicitar Informações

Agora você pode pedir ao agente coisas como:

```
"Quais erros estão na minha aplicação?"
"Qual é a estrutura das minhas rotas?"
"Ajude-me a adicionar um novo endpoint"
"Migre meu código para as melhores práticas do Next.js 16"
```

## 🛠️ Capacidades Disponíveis

O `next-devtools-mcp` fornece as seguintes ferramentas:

### `get_errors`
- Recupera erros de compilação
- Erros de tempo de execução
- Erros de tipo do TypeScript

### `get_logs`
- Acessa logs de desenvolvimento
- Saída do console do navegador
- Logs do servidor

### `get_page_metadata`
- Metadados sobre páginas específicas
- Rotas e componentes
- Informações de renderização (SSR/SSG/ISR)

### `get_project_metadata`
- Estrutura completa do projeto
- Configuração (next.config.ts)
- URL do servidor de desenvolvimento
- Versão do Next.js

### `get_server_action_by_id`
- Procura Server Actions pelo ID
- Encontra arquivo de origem
- Retorna nome da função

## 📊 Fluxo de Trabalho

```
┌─────────────────────────────────────┐
│  npm run dev                        │
│  (Servidor Next.js em execução)     │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│  .mcp.json detecta Next.js          │
│  next-devtools-mcp inicializa       │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│  MCP Server em /_next/mcp           │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│  Agente de IA se conecta            │
│  Acessa ferramentas em tempo real   │
└─────────────────────────────────────┘
```

## 🔍 Exemplos de Uso

### Diagnosticar Erros

**Você:** "Quais erros estão na minha aplicação agora?"

**Agente (via MCP):**
1. Chama `get_errors`
2. Obtém lista de erros de compilação/runtime
3. Analisa e sugere correções

### Entender Estrutura

**Você:** "Mostre-me a estrutura de rotas do meu app"

**Agente (via MCP):**
1. Chama `get_project_metadata`
2. Obtém informações sobre todas as rotas
3. Exibe diagrama visual

### Adicionar Funcionalidade

**Você:** "Adicione um novo endpoint de API seguindo o padrão do meu projeto"

**Agente (via MCP):**
1. Chama `get_project_metadata` - entende a estrutura
2. Chama `get_page_metadata` - vê páginas existentes
3. Gera novo código que segue o padrão

### Migrar para Melhores Práticas

**Você:** "Meu projeto segue as melhores práticas do Next.js 16?"

**Agente (via MCP):**
1. Chama `get_project_metadata` - verifica versão
2. Analisa código usando conhecimento Next.js
3. Sugere melhorias específicas

## 🐛 Troubleshooting

### MCP Server não se conecta

```bash
# 1. Verificar versão do Next.js
npm ls next

# 2. Assegurar que o servidor está rodando
npm run dev

# 3. Verificar que .mcp.json existe
cat .mcp.json

# 4. Reiniciar o servidor
# (Pressionar Ctrl+C e rodar npm run dev novamente)

# 5. Verificar logs do agente
# Seu agente deve mostrar logs de conexão do MCP
```

### Permissões Negadas

Se receber erro de permissão ao conectar:
- Verifique se `npm run dev` está em execução
- Confirme que o servidor está acessível em `localhost:3000`
- Revise logs do agente para mais detalhes

## 📚 Recursos

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [MCP Specification](https://spec.modelcontextprotocol.io)
- [next-devtools-mcp Repository](https://github.com/vercel/next.js/tree/canary/packages/next-devtools-mcp)

## ✨ Benefícios

Com MCP habilitado:

✅ Agentes entendem sua arquitetura em tempo real  
✅ Erros são detectados e sugeridos imediatamente  
✅ Código gerado segue seus padrões  
✅ Melhor compreensão de contexto do projeto  
✅ Desenvolvimento mais rápido e assistido  

---

**Status:** ✅ MCP Server configurado e pronto para uso!

**Próximo passo:** Inicie seu servidor com `npm run dev` e seu agente se conectará automaticamente.
