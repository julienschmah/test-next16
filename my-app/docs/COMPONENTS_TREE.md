# 📊 Árvore Completa de Componentes

```
my-app/app/components/
│
├── 🔐 auth/
│   ├── SignInForm.tsx
│   └── SignUpForm.tsx
│
├── 📅 calendar/
│   └── Calendar.tsx
│
├── 📊 charts/
│   ├── bar/
│   │   └── BarChartOne.tsx
│   └── line/
│       └── LineChartOne.tsx
│
├── 🎨 common/
│   ├── ComponentCard.tsx ⭐ (Wrapper padrão)
│   ├── PageBreadCrumb.tsx
│   ├── ThemeToggleButton.tsx
│   ├── ThemeTogglerTwo.tsx
│   ├── GridShape.tsx
│   └── ChartTab.tsx
│
├── 🛍️ ecommerce/
│   ├── DemographicCard.tsx
│   ├── CountryMap.tsx
│   ├── EcommerceMetrics.tsx
│   ├── MonthlySalesChart.tsx
│   ├── MonthlyTarget.tsx
│   ├── RecentOrders.tsx (com Tabela)
│   └── StatisticsChart.tsx
│
├── 📋 example/
│   └── ModalExample/
│       ├── DefaultModal.tsx
│       ├── VerticallyCenteredModal.tsx
│       ├── FullScreenModal.tsx
│       ├── FormInModal.tsx
│       └── ModalBasedAlerts.tsx
│
├── 📝 form/
│   ├── input/ (Componentes Base)
│   │   ├── InputField.tsx ⭐ (Text, Email, Password, etc)
│   │   ├── Checkbox.tsx
│   │   ├── Radio.tsx
│   │   ├── RadioSm.tsx
│   │   ├── TextArea.tsx
│   │   └── FileInput.tsx
│   │
│   ├── switch/
│   │   └── Switch.tsx ⭐ (Toggle on/off)
│   │
│   ├── group-input/
│   │   └── PhoneInput.tsx
│   │
│   ├── form-elements/ (Exemplos de Uso)
│   │   ├── DefaultInputs.tsx
│   │   ├── InputStates.tsx (disabled, error, success)
│   │   ├── InputGroup.tsx
│   │   ├── SelectInputs.tsx
│   │   ├── CheckboxComponents.tsx
│   │   ├── RadioButtons.tsx
│   │   ├── ToggleSwitch.tsx
│   │   ├── TextAreaInput.tsx
│   │   ├── FileInputExample.tsx
│   │   └── DropZone.tsx
│   │
│   ├── Select.tsx (Dropdown Select)
│   ├── MultiSelect.tsx (Multi-select)
│   ├── Label.tsx (Label para inputs)
│   ├── Form.tsx (Wrapper de formulário)
│   └── date-picker.tsx (Data picker)
│
├── 👤 header/
│   ├── UserDropdown.tsx
│   └── NotificationDropdown.tsx
│
├── 📊 tables/
│   ├── BasicTableOne.tsx ⭐
│   └── Pagination.tsx ⭐
│
├── 🎨 ui/ (Componentes Base Reutilizáveis)
│   │
│   ├── button/
│   │   └── Button.tsx ⭐
│   │       └── Tamanhos: sm, md
│   │       └── Variantes: primary, outline
│   │       └── Suporta ícones: startIcon, endIcon
│   │
│   ├── badge/
│   │   └── Badge.tsx ⭐
│   │       └── Variantes: light, solid
│   │       └── Tamanhos: sm, md
│   │       └── Cores: primary, success, error, warning, info, light, dark
│   │
│   ├── modal/
│   │   └── index.tsx ⭐
│   │       └── Suporta fullscreen
│   │       └── Fecha com ESC
│   │       └── Botão de fechar customizável
│   │
│   ├── dropdown/
│   │   ├── Dropdown.tsx
│   │   └── DropdownItem.tsx
│   │
│   ├── table/
│   │   └── index.tsx
│   │       ├── Table
│   │       ├── TableHeader
│   │       ├── TableBody
│   │       ├── TableRow
│   │       └── TableCell
│   │
│   ├── alert/
│   │   └── Alert.tsx
│   │
│   ├── avatar/
│   │   └── Avatar.tsx
│   │
│   ├── images/
│   │   ├── ResponsiveImage.tsx
│   │   ├── TwoColumnImageGrid.tsx
│   │   └── ThreeColumnImageGrid.tsx
│   │
│   └── video/
│       ├── VideosExample.tsx
│       └── YouTubeEmbed.tsx
│
├── 👥 user-profile/
│   ├── UserInfoCard.tsx
│   ├── UserMetaCard.tsx
│   └── UserAddressCard.tsx
│
└── 🎬 videos/
    └── (Integração com video/)
```

---

## 🎯 Componentes por Frequência de Uso

### 🔥 Críticos (Usados em muitos lugares)
1. **ComponentCard** - Container wrapper
2. **Button** - Botão principal
3. **InputField** - Input principal
4. **Table** - Visualização de dados

### ⚡ Frequentes (Usados regularmente)
1. **Badge** - Status/Tags
2. **Modal** - Popups
3. **Switch** - Toggles
4. **Checkbox** - Seleções múltiplas
5. **Radio** - Seleção única

### 📌 Regulares (Usados quando necessário)
1. **Dropdown** - Menus
2. **Pagination** - Navegação
3. **Avatar** - Perfis
4. **Alert** - Notificações

### 🌟 Especializados (Contextos específicos)
1. **EcommerceMetrics** - E-commerce
2. **UserDropdown** - Header
3. **Calendar** - Agendamento
4. **Chart** - Analytics
5. **YouTubeEmbed** - Mídia

---

## 🏗️ Estrutura por Propósito

### Formulários (form/)
├── Inputs básicos: InputField, TextArea, FileInput
├── Seleção: Checkbox, Radio, Select, MultiSelect
├── Especiais: PhoneInput, DatePicker
└── Exemplo: form-elements

### Dados (tables/, ecommerce/)
├── Visualização: Table, BasicTableOne
├── Navegação: Pagination
└── Contexto específico: RecentOrders, DemographicCard

### UI Base (ui/)
├── Ações: Button
├── Feedback: Badge, Alert
├── Estrutura: Modal, Dropdown, Table
└── Mídia: Avatar, Images, Video

### Navegação (header/, common/)
├── Topo: UserDropdown, NotificationDropdown
├── Sidebar: PageBreadCrumb
└── Tema: ThemeToggleButton

### Domínio Específico (auth/, ecommerce/, user-profile/)
├── Autenticação: SignIn/SignUp
├── E-commerce: Métricas, Vendas, Pedidos
└── Usuário: Info, Meta, Endereço

---

## 💡 Padrões de Implementação

### Padrão 1: Componente com Estados
```
InputField
├── Estado: normal
├── Estado: success
├── Estado: error
└── Estado: disabled
```

### Padrão 2: Componente Composto
```
Table
├── Table (container)
├── TableHeader
├── TableBody
├── TableRow
└── TableCell
```

### Padrão 3: Componente com Variantes
```
Badge/Button
├── Tamanho: sm, md, lg
├── Variante: primary, outline
└── Cor: brand, success, error, etc
```

### Padrão 4: Wrapper/Container
```
ComponentCard
├── Título obrigatório
├── Descrição opcional
├── Classe customizável
└── Children (conteúdo)
```

---

## 📊 Matriz de Componentes

| Componente | Tipo | Client? | Dark Mode | Customizável |
|-----------|------|---------|-----------|--------------|
| Button | UI | ❌ | ✅ | ✅ |
| Badge | UI | ❌ | ✅ | ✅ |
| Modal | UI | ✅ | ✅ | ✅ |
| InputField | Form | ❌ | ✅ | ✅ |
| Switch | Form | ✅ | ✅ | ✅ |
| Table | UI | ❌ | ✅ | ✅ |
| Dropdown | UI | ✅ | ✅ | ✅ |
| ComponentCard | Common | ❌ | ✅ | ✅ |
| Pagination | Tables | ✅ | ✅ | ✅ |
| UserDropdown | Header | ✅ | ✅ | ✅ |

---

## 🚀 Quick Start para Desenvolvedores

### Para criar um novo FORM:
```
1. Use ComponentCard como wrapper
2. Use InputField para inputs
3. Use Label para labels
4. Use Button para submit
5. Envolva em ComponentCard
```

### Para criar uma nova TABELA:
```
1. Use Table, TableHeader, TableBody
2. Use Badge para status
3. Use Pagination para navegação
4. Envolva em ComponentCard
```

### Para criar um novo MODAL:
```
1. Use hook useModal
2. Use Modal component
3. Passe isOpen, onClose, children
4. Use Button para trigger
```

### Para criar um novo CARD:
```
1. Use ComponentCard
2. Passe title, desc (opcional)
3. Passe children
4. Aplique className se precisar
```

---

## ⚠️ Notas Importantes

- **Todos os componentes em `ui/` são reutilizáveis** - não copie, importe!
- **ComponentCard é o padrão** - use como wrapper principal
- **Dark mode é obrigatório** - sempre use classes `dark:`
- **TypeScript é strict** - sempre declare interfaces
- **"use client" apenas quando necessário** - componentes com state/events

---

Criado em: 2025-11-10
Próxima atualização: quando novos componentes forem adicionados
