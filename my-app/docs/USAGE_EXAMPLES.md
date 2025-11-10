# 📖 Guia de Uso - Exemplos Práticos

## 1. BUTTON

### Uso Básico
```tsx
import Button from "@/components/ui/button/Button";

export default function Example() {
  const handleClick = () => console.log("Clicado!");
  
  return (
    <Button onClick={handleClick}>
      Clique aqui
    </Button>
  );
}
```

### Com Ícone
```tsx
import Button from "@/components/ui/button/Button";
import { SaveIcon } from "@/icons";

export default function Example() {
  return (
    <Button startIcon={<SaveIcon />}>
      Salvar
    </Button>
  );
}
```

### Variantes
```tsx
<Button variant="primary" size="md">
  Primário
</Button>

<Button variant="outline" size="sm">
  Outline
</Button>
```

---

## 2. INPUT FIELD

### Padrão
```tsx
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";

export default function Example() {
  const [email, setEmail] = React.useState("");
  
  return (
    <div>
      <Label>Email</Label>
      <InputField 
        type="email"
        placeholder="seu@email.com"
        onChange={(e) => setEmail(e.target.value)}
      />
    </div>
  );
}
```

### Com Estados
```tsx
// Success state
<InputField 
  type="text"
  success={true}
  hint="Email verificado com sucesso!"
/>

// Error state
<InputField 
  type="text"
  error={true}
  hint="Email já cadastrado"
/>

// Disabled
<InputField 
  type="text"
  disabled={true}
  placeholder="Desabilitado"
/>
```

### Tipos Suportados
```tsx
<InputField type="text" />
<InputField type="email" />
<InputField type="password" />
<InputField type="number" />
<InputField type="date" />
<InputField type="time" />
```

---

## 3. MODAL

### Setup (use hook)
```tsx
"use client";
import { useModal } from "@/hooks/useModal";
import { Modal } from "@/components/ui/modal";
import Button from "@/components/ui/button/Button";

export default function Example() {
  const { isOpen, openModal, closeModal } = useModal();
  
  return (
    <>
      <Button onClick={openModal}>
        Abrir Modal
      </Button>
      
      <Modal isOpen={isOpen} onClose={closeModal}>
        <div className="p-6">
          <h2>Título do Modal</h2>
          <p>Conteúdo aqui</p>
          <Button onClick={closeModal}>Fechar</Button>
        </div>
      </Modal>
    </>
  );
}
```

### Modal Fullscreen
```tsx
<Modal 
  isOpen={isOpen} 
  onClose={closeModal}
  isFullscreen={true}
>
  {/* Conteúdo ocupa toda a tela */}
</Modal>
```

### Modal Sem Botão de Fechar
```tsx
<Modal 
  isOpen={isOpen} 
  onClose={closeModal}
  showCloseButton={false}
>
  {/* Sem X no canto */}
</Modal>
```

---

## 4. BADGE

### Cores e Variantes
```tsx
import Badge from "@/components/ui/badge/Badge";

<Badge color="primary" variant="light">Primary Light</Badge>
<Badge color="primary" variant="solid">Primary Solid</Badge>

<Badge color="success" variant="light">Success</Badge>
<Badge color="error" variant="solid">Error</Badge>
<Badge color="warning" variant="light">Warning</Badge>
<Badge color="info" variant="solid">Info</Badge>
```

### Com Ícones
```tsx
<Badge startIcon={<CheckIcon />}>Aprovado</Badge>
<Badge endIcon={<XIcon />} color="error">Rejeitado</Badge>
```

### Tamanhos
```tsx
<Badge size="sm">Pequeno</Badge>
<Badge size="md">Médio</Badge>
```

---

## 5. CHECKBOX

### Básico
```tsx
"use client";
import Checkbox from "@/components/form/input/Checkbox";
import { useState } from "react";

export default function Example() {
  const [checked, setChecked] = useState(false);
  
  return (
    <Checkbox 
      checked={checked}
      onChange={setChecked}
      label="Concordo com os termos"
    />
  );
}
```

### Múltiplos
```tsx
const [checks, setChecks] = useState({
  option1: false,
  option2: true,
  option3: false,
});

<div className="space-y-3">
  <Checkbox 
    checked={checks.option1}
    onChange={(val) => setChecks({...checks, option1: val})}
    label="Opção 1"
  />
  <Checkbox 
    checked={checks.option2}
    onChange={(val) => setChecks({...checks, option2: val})}
    label="Opção 2"
  />
  <Checkbox 
    checked={checks.option3}
    onChange={(val) => setChecks({...checks, option3: val})}
    label="Opção 3"
  />
</div>
```

---

## 6. RADIO

```tsx
"use client";
import Radio from "@/components/form/input/Radio";
import { useState } from "react";

export default function Example() {
  const [selected, setSelected] = useState("option1");
  
  return (
    <div className="space-y-3">
      <Radio
        id="radio1"
        name="group"
        value="option1"
        checked={selected === "option1"}
        onChange={() => setSelected("option1")}
        label="Opção 1"
      />
      <Radio
        id="radio2"
        name="group"
        value="option2"
        checked={selected === "option2"}
        onChange={() => setSelected("option2")}
        label="Opção 2"
      />
    </div>
  );
}
```

---

## 7. SWITCH (Toggle)

```tsx
"use client";
import Switch from "@/components/form/switch/Switch";
import { useState } from "react";

export default function Example() {
  const [enabled, setEnabled] = useState(true);
  
  return (
    <Switch 
      checked={enabled}
      onChange={setEnabled}
    />
  );
}
```

---

## 8. TABLE

### Completa
```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const users: User[] = [
  { id: 1, name: "John", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane", email: "jane@example.com", role: "User" },
];

export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableCell>Nome</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Role</TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

---

## 9. PAGINATION

```tsx
"use client";
import Pagination from "@/components/tables/Pagination";
import { useState } from "react";

export default function Example() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;
  
  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
    />
  );
}
```

---

## 10. COMPONENT CARD

### Padrão
```tsx
import ComponentCard from "@/components/common/ComponentCard";

export default function Example() {
  return (
    <ComponentCard 
      title="Meu Componente"
      desc="Descrição opcional"
    >
      <div>Conteúdo aqui</div>
    </ComponentCard>
  );
}
```

### Com Customização
```tsx
<ComponentCard 
  title="Dashboard"
  className="md:col-span-2"
>
  {/* Conteúdo */}
</ComponentCard>
```

---

## 11. DROPDOWN

```tsx
"use client";
import { Dropdown } from "@/components/ui/dropdown/Dropdown";
import { DropdownItem } from "@/components/ui/dropdown/DropdownItem";
import Button from "@/components/ui/button/Button";

export default function Example() {
  return (
    <Dropdown trigger={<Button>Menu</Button>}>
      <DropdownItem onClick={() => console.log("Edit")}>
        Editar
      </DropdownItem>
      <DropdownItem onClick={() => console.log("Delete")}>
        Deletar
      </DropdownItem>
    </Dropdown>
  );
}
```

---

## 12. FORMULÁRIO COMPLETO

```tsx
"use client";
import { useState } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Checkbox from "@/components/form/input/Checkbox";
import Button from "@/components/ui/button/Button";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
  };
  
  return (
    <ComponentCard title="Login">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label>Email</Label>
          <InputField 
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div>
          <Label>Senha</Label>
          <InputField 
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
        <div>
          <Checkbox 
            checked={rememberMe}
            onChange={setRememberMe}
            label="Lembrar-me"
          />
        </div>
        
        <Button type="submit" className="w-full">
          Entrar
        </Button>
      </form>
    </ComponentCard>
  );
}
```

---

## 13. LAYOUT COM CARDS E GRID

```tsx
import ComponentCard from "@/components/common/ComponentCard";
import Badge from "@/components/ui/badge/Badge";

export default function Dashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <ComponentCard 
        title="Métrica 1"
        desc="Descrição"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold">1,234</p>
            <p className="text-gray-500">Total</p>
          </div>
          <Badge color="success">+12%</Badge>
        </div>
      </ComponentCard>
      
      <ComponentCard 
        title="Métrica 2"
        desc="Descrição"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold">567</p>
            <p className="text-gray-500">Total</p>
          </div>
          <Badge color="error">-5%</Badge>
        </div>
      </ComponentCard>
    </div>
  );
}
```

---

## 14. SELECT

```tsx
"use client";
import Select from "@/components/form/Select";
import Label from "@/components/form/Label";
import { useState } from "react";

export default function Example() {
  const [selected, setSelected] = useState("");
  
  return (
    <div>
      <Label>Escolha uma opção</Label>
      <Select 
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">Selecione...</option>
        <option value="opt1">Opção 1</option>
        <option value="opt2">Opção 2</option>
        <option value="opt3">Opção 3</option>
      </Select>
    </div>
  );
}
```

---

## 15. FILE INPUT

```tsx
"use client";
import FileInput from "@/components/form/input/FileInput";
import Label from "@/components/form/Label";

export default function Example() {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("Arquivo selecionado:", file.name, file.size);
    }
  };
  
  return (
    <div>
      <Label>Fazer upload</Label>
      <FileInput onChange={handleFileChange} />
    </div>
  );
}
```

---

## 16. TEXTAREA

```tsx
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";

export default function Example() {
  const [message, setMessage] = React.useState("");
  
  return (
    <div>
      <Label>Mensagem</Label>
      <TextArea 
        placeholder="Digite sua mensagem..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
    </div>
  );
}
```

---

## 17. ALERT

```tsx
import Alert from "@/components/ui/alert/Alert";

export default function Example() {
  return (
    <div className="space-y-4">
      <Alert variant="success">
        ✓ Operação realizada com sucesso!
      </Alert>
      
      <Alert variant="error">
        ✗ Ocorreu um erro ao processar a solicitação
      </Alert>
      
      <Alert variant="warning">
        ⚠ Atenção: Esta ação não pode ser desfeita
      </Alert>
      
      <Alert variant="info">
        ℹ Informação importante para você
      </Alert>
    </div>
  );
}
```

---

## 18. AVATAR

```tsx
import Avatar from "@/components/ui/avatar/Avatar";

export default function Example() {
  return (
    <div className="flex gap-4">
      <Avatar 
        src="/images/user/user-1.jpg"
        alt="Usuário 1"
        size="sm"
      />
      <Avatar 
        src="/images/user/user-2.jpg"
        alt="Usuário 2"
        size="md"
      />
      <Avatar 
        src="/images/user/user-3.jpg"
        alt="Usuário 3"
        size="lg"
      />
    </div>
  );
}
```

---

## 19. BREADCRUMB

```tsx
import PageBreadCrumb from "@/components/common/PageBreadCrumb";

export default function Example() {
  return (
    <PageBreadCrumb pageTitle="Configurações" />
  );
}
```

---

## 20. MULTI-SELECT

```tsx
"use client";
import MultiSelect from "@/components/form/MultiSelect";
import Label from "@/components/form/Label";
import { useState } from "react";

export default function Example() {
  const [selected, setSelected] = useState<string[]>([]);
  
  const options = [
    { value: "opt1", label: "Opção 1" },
    { value: "opt2", label: "Opção 2" },
    { value: "opt3", label: "Opção 3" },
  ];
  
  return (
    <div>
      <Label>Selecione múltiplas opções</Label>
      <MultiSelect 
        options={options}
        value={selected}
        onChange={setSelected}
      />
    </div>
  );
}
```

---

## 🎨 Dicas de Styling

### Dark Mode
Todos os componentes suportam dark mode automaticamente. Basta adicionar `dark:` às classes Tailwind.

### Customização
Todos os componentes aceitam `className` para customização adicional:
```tsx
<Button className="w-full">Botão Full Width</Button>
<InputField className="text-lg" />
```

### Espaçamento
Use Tailwind para espaçamento:
```tsx
<div className="space-y-4">
  <InputField />
  <InputField />
  <Button>Submit</Button>
</div>
```

### Grid
Para layouts:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <ComponentCard>Card 1</ComponentCard>
  <ComponentCard>Card 2</ComponentCard>
  <ComponentCard>Card 3</ComponentCard>
</div>
```

---

## 🔗 Imports Mais Comuns

```tsx
// Componentes UI
import Button from "@/components/ui/button/Button";
import Badge from "@/components/ui/badge/Badge";
import { Modal } from "@/components/ui/modal";
import { Table, TableHeader, TableBody, TableRow, TableCell } from "@/components/ui/table";
import Alert from "@/components/ui/alert/Alert";
import Avatar from "@/components/ui/avatar/Avatar";

// Formulários
import InputField from "@/components/form/input/InputField";
import Checkbox from "@/components/form/input/Checkbox";
import Radio from "@/components/form/input/Radio";
import Switch from "@/components/form/switch/Switch";
import Label from "@/components/form/Label";
import Select from "@/components/form/Select";
import TextArea from "@/components/form/input/TextArea";

// Comuns
import ComponentCard from "@/components/common/ComponentCard";
import PageBreadCrumb from "@/components/common/PageBreadCrumb";

// Hooks
import { useModal } from "@/hooks/useModal";
```

---

Última atualização: 2025-11-10
