# 📐 Guia de Componentização - Padrões Obrigatórios

**Status:** ✅ Obrigatório para TODOS os componentes  
**Última atualização:** 2025-11-10  
**Autor:** Architecture Team

---

## 🎯 Princípios Fundamentais

### ✅ DEVE TER

1. **Tipos TypeScript Forte**
   - Interface ou Type para cada componente
   - Props bem documentadas com JSDoc

2. **Sem Hardcode**
   - TUDO vem de props ou CONFIG
   - Strings, números, cores: sempre componentizados

3. **Reutilizável**
   - Componente deve funcionar em múltiplos contextos
   - Props flexíveis

4. **Dark Mode Suportado**
   - Classes com `dark:` em todos os estilos
   - Testado em ambos os temas

5. **Responsivo**
   - Breakpoints do CONFIG.breakpoints
   - Mobile-first approach

### ❌ NÃO PODE TER

1. ❌ `"texto hardcoded"` - **Deve ser prop**
2. ❌ `width: "200px"` - **Deve usar CONFIG.spacing**
3. ❌ `color: "#0ea5e9"` - **Deve usar CONFIG.theme**
4. ❌ `fontSize: "16px"` - **Deve usar CONFIG.typography**
5. ❌ `import hardcodedData from '...'` - **Deve receber como prop**
6. ❌ Sem tipos TypeScript - **SEMPRE tipado**

---

## 📝 Template de Componente Perfeito

### Estrutura

```
app/components/
├── [categoria]/
│   ├── ComponentName.tsx       # Componente
│   ├── ComponentName.types.ts  # Tipos (opcional, se muito grande)
│   └── index.ts               # Export
```

### Arquivo: `ComponentName.tsx`

```tsx
/**
 * 🎯 NomeDoComponente
 *
 * Descrição do que faz.
 *
 * @example
 * ```tsx
 * <NomeDoComponente
 *   title="Meu Título"
 *   variant="primary"
 *   onClick={() => console.log('clicado')}
 * />
 * ```
 */

import React from "react";
import { CONFIG } from "@/app/config";

// ============================================
// TIPOS
// ============================================

/**
 * Props do componente
 */
export interface NomeDoComponenteProps {
  /** Descrição da prop */
  title: string;

  /** Prop opcional com tipo específico */
  variant?: "primary" | "secondary" | "tertiary";

  /** Callback */
  onClick?: (value: string) => void;

  /** Classes customizadas */
  className?: string;
}

// ============================================
// COMPONENTE
// ============================================

const NomeDoComponente: React.FC<NomeDoComponenteProps> = ({
  title,
  variant = "primary",
  onClick,
  className = "",
}) => {
  // ============================================
  // CONSTANTES (CONFIG, NUNCA HARDCODE)
  // ============================================

  const variants = {
    primary: {
      bg: "bg-blue-500",
      text: "text-white",
    },
    secondary: {
      bg: "bg-gray-200",
      text: "text-gray-800",
    },
    tertiary: {
      bg: "bg-transparent",
      text: "text-gray-700",
    },
  } as const;

  const currentVariant = variants[variant];

  // ============================================
  // HANDLERS
  // ============================================

  const handleClick = (): void => {
    if (onClick) {
      onClick(title);
    }
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <button
      onClick={handleClick}
      className={`
        px-${CONFIG.spacing.md}
        py-${CONFIG.spacing.sm}
        rounded-lg
        font-medium
        transition-all
        ${currentVariant.bg}
        ${currentVariant.text}
        ${className}
      `}
    >
      {title}
    </button>
  );
};

export default NomeDoComponente;
```

### Arquivo: `index.ts` (na pasta)

```ts
export { default as NomeDoComponente } from "./NomeDoComponente";
export type { NomeDoComponenteProps } from "./NomeDoComponente";
```

---

## 🎨 Exemplos Práticos

### ✅ BOM - Componentizado

```tsx
interface CardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  variant?: "info" | "success" | "error";
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  icon,
  variant = "info",
  onClick,
}) => {
  const colors = CONFIG.theme[variant];
  const spacing = CONFIG.spacing.md;

  return (
    <div
      onClick={onClick}
      className={`
        p-${spacing}
        rounded-lg
        border-2
        bg-${colors[50]}
        border-${colors[200]}
        cursor-pointer
        transition-all
        hover:shadow-lg
        dark:bg-${colors[900]}
        dark:border-${colors[700]}
      `}
    >
      {icon && <div className={`text-${colors[500]}`}>{icon}</div>}
      <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
};
```

### ❌ RUIM - Com Hardcode

```tsx
const Card = ({ title }) => {
  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "8px",
        backgroundColor: "#f0f9ff",
        border: "2px solid #bae6fd",
      }}
    >
      <h3 style={{ color: "#0284c7", fontSize: "16px" }}>{title}</h3>
      <p>Descrição fixa aqui</p>
      <button onClick={() => console.log("clicado")}>Clique</button>
    </div>
  );
};
```

---

## 🔍 Checklist de Qualidade

### Antes de submeter PR, verificar:

- [ ] **Tipos TypeScript**
  - [ ] Interface/Type definida
  - [ ] Todas as props tipadas
  - [ ] Return type explícito em funções

- [ ] **Sem Hardcode**
  - [ ] Grep: `"` (strings fixas) - ❌ Não deve ter
  - [ ] Grep: `#[0-9a-f]{6}` (cores) - ❌ Não deve ter
  - [ ] Grep: `px`, `em`, `rem` (espaçamento inline) - ❌ Não deve ter

- [ ] **Reutilizável**
  - [ ] Componente é genérico?
  - [ ] Props suficientes para diferentes usos?
  - [ ] Testado com dados diferentes?

- [ ] **Dark Mode**
  - [ ] Todas as cores têm `dark:` prefix?
  - [ ] Testado em dark mode?
  - [ ] Sem cores hardcoded?

- [ ] **Responsivo**
  - [ ] Testado em mobile?
  - [ ] Testado em desktop?
  - [ ] Usa breakpoints corretos?

- [ ] **Acessibilidade**
  - [ ] Alt text em imagens?
  - [ ] ARIA labels corretos?
  - [ ] Keyboard navigation?
  - [ ] Contraste de cores adequado?

- [ ] **Performance**
  - [ ] Usa memo se necessário?
  - [ ] Callbacks otimizados?
  - [ ] Sem renders desnecessários?

- [ ] **Documentação**
  - [ ] JSDoc completo?
  - [ ] Exemplos de uso?
  - [ ] Props bem descritas?

---

## 🚫 Anti-Patterns Comuns

### Anti-Pattern 1: Hardcode de Strings

```tsx
// ❌ RUIM
const Button = () => (
  <button>Clique aqui</button>
);

// ✅ BOM
interface ButtonProps {
  label: string;
  onClick: () => void;
}

const Button: React.FC<ButtonProps> = ({ label, onClick }) => (
  <button onClick={onClick}>{label}</button>
);
```

### Anti-Pattern 2: Cores Hardcoded

```tsx
// ❌ RUIM
const Badge = ({ status }) => (
  <div style={{ backgroundColor: "#22c55e" }}>
    {status}
  </div>
);

// ✅ BOM
const Badge: React.FC<{ status: string; variant?: "success" | "error" }> = ({
  status,
  variant = "success",
}) => {
  const bgColor = variant === "success" ? "bg-green-500" : "bg-red-500";
  return <div className={bgColor}>{status}</div>;
};
```

### Anti-Pattern 3: Data Hardcoded

```tsx
// ❌ RUIM
const UserList = () => (
  <ul>
    <li>João</li>
    <li>Maria</li>
    <li>Pedro</li>
  </ul>
);

// ✅ BOM
interface User {
  id: string;
  name: string;
}

interface UserListProps {
  users: User[];
  onUserClick?: (id: string) => void;
}

const UserList: React.FC<UserListProps> = ({ users, onUserClick }) => (
  <ul>
    {users.map((user) => (
      <li
        key={user.id}
        onClick={() => onUserClick?.(user.id)}
      >
        {user.name}
      </li>
    ))}
  </ul>
);
```

### Anti-Pattern 4: Sem Tipos

```tsx
// ❌ RUIM
const Card = ({ title, description, icon }) => (
  <div>
    <h3>{title}</h3>
    <p>{description}</p>
    {icon && <span>{icon}</span>}
  </div>
);

// ✅ BOM
interface CardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary";
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  icon,
  variant = "primary",
}) => (
  <div>
    <h3>{title}</h3>
    <p>{description}</p>
    {icon && <span>{icon}</span>}
  </div>
);
```

---

## 📊 Matriz de Decisão

### Quando usar Props vs CONFIG?

| Situação | Usar | Exemplo |
|----------|------|---------|
| Cor que varia por variant | Props + CONFIG | `variant="success"` |
| Cor padrão do app | CONFIG | `theme.primary[500]` |
| Tamanho que varia | Props + CONFIG | `size="md"` |
| Espaçamento padrão | CONFIG | `spacing.md` |
| Texto que muda | Props | `title="Meu Título"` |
| Label de botão | Props | `label="Salvar"` |
| Breakpoint responsivo | CONFIG | `breakpoints.md` |
| Arquivo de imagem | Props ou config | `imageSrc="/img.png"` |

---

## 🧪 Testes

Todos os componentes DEVEM ter testes:

```tsx
// NomeDoComponente.test.tsx

import { render, screen } from "@testing-library/react";
import NomeDoComponente from "./NomeDoComponente";

describe("NomeDoComponente", () => {
  it("renderiza com props básicas", () => {
    render(<NomeDoComponente title="Teste" />);
    expect(screen.getByText("Teste")).toBeInTheDocument();
  });

  it("chama onClick quando clicado", () => {
    const onClick = jest.fn();
    render(<NomeDoComponente title="Teste" onClick={onClick} />);
    screen.getByRole("button").click();
    expect(onClick).toHaveBeenCalled();
  });

  it("suporta className customizada", () => {
    const { container } = render(
      <NomeDoComponente title="Teste" className="custom-class" />
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });
});
```

---

## 🚀 Migração de Componentes Legados

### Passo 1: Identificar Hardcodes

```bash
# Procurar por strings
grep -r '".*"' app/components --include="*.tsx"

# Procurar por cores
grep -r '#[0-9a-f]\{6\}' app/components --include="*.tsx"

# Procurar por espaçamento inline
grep -r 'px\|em\|rem' app/components --include="*.tsx"
```

### Passo 2: Extrair para Config

```tsx
// Antes
const padding = "16px";

// Depois
const padding = CONFIG.spacing.md; // "1rem"
```

### Passo 3: Converter para Props

```tsx
// Antes
const MyComponent = () => (
  <div>Texto fixo</div>
);

// Depois
interface MyComponentProps {
  text: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ text }) => (
  <div>{text}</div>
);
```

---

## 📚 Referências

- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Acessibilidade Web (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## ❓ FAQ

**P: Posso usar hardcode em componentes internos?**  
R: Não. NUNCA. Nem em componentes internos/privados. Tudo deve ser componentizado.

**P: E se o CONFIG não tiver o valor que preciso?**  
R: Adicione ao CONFIG. Abra issue no repositório.

**P: Qual é o limite de props?**  
R: Não há limite, mas se passar de 10 props, considere quebrar em sub-componentes.

**P: Preciso escrever testes para componentes pequenos?**  
R: Sim. Todos os componentes devem ter testes.

**P: Posso usar inline styles?**  
R: Só com `className` e Tailwind. Nunca `style={{}}` com valores diretos.

---

**Última revisão:** 2025-11-10  
**Próxima revisão:** 2025-12-10
