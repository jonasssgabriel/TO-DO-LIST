# To-Do List React + TypeScript

[![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-4.0-green?logo=vite&logoColor=white)](https://vitejs.dev/)

---

## Sobre o Projeto
Aplicação simples de **To-Do List** construída com **React** e **TypeScript**.  
Permite adicionar tarefas, marcá-las como concluídas e visualizar a lista na tela.  
**Observação:** não há persistência de dados, então as tarefas são perdidas ao atualizar a página.

---

## Tecnologias Utilizadas
- **React** – Biblioteca para criação de interfaces.
- **TypeScript** – Tipagem estática para maior segurança do código.
- **Vite** – Ferramenta de build e desenvolvimento rápido.
- **CSS** – Estilização da aplicação.

---

## Estrutura de Componentes
- **App.tsx** Componente principal que gerencia o estado das tarefas, adiciona novas tarefas e renderiza o formulário e a lista.

- **TodoForm.tsx** Formulário para adicionar novas tarefas. Recebe uma função `addTask` via props e mantém o estado do input de texto localmente.

- **TodoList.tsx** Lista todas as tarefas recebidas via props. Mostra uma mensagem caso não haja tarefas. Passa cada tarefa para o componente `TodoItem`.

- **TodoItem.tsx** Representa um item individual da lista. Permite marcar como concluído ao clicar. Recebe a tarefa e a função `toggleTask` via props.

---

## Gerenciamento de Estado (useState)
O estado principal é gerenciado em **`App.tsx`**:
```ts
const [tasks, setTasks] = useState<Task[]>([]);
```
- `tasks`: array que armazena todas as tarefas.
- `setTasks`: função para atualizar o array de tarefas.

**Exemplo de adição de tarefa:**

```ts
const addTask = (text: string) => {
  const trimmed = text.trim();
  if (!trimmed) return;
  const newTask: Task = { id: Date.now(), text: trimmed, completed: false };
  setTasks([...tasks, newTask]);
};
```

**Exemplo de marcar tarefa como concluída:**

```ts
const toggleTask = (id: number) => {
  setTasks(tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  ));
};
```

### Tipagem com TypeScript
A interface `Task` define a estrutura de cada tarefa:

```ts
export interface Task {
  id: number;         // Identificador único da tarefa
  text: string;       // Texto da tarefa
  completed: boolean; // Indica se a tarefa foi concluída
}
```
As props dos componentes também são tipadas para garantir consistência.

### Efeitos Colaterais (useEffect)
Atualmente, a aplicação não possui efeitos complexos, mas o `useEffect` poderia ser utilizado para:

- Salvar tarefas no `localStorage`.
- Exibir logs no console sempre que a lista de tarefas muda.
- Sincronizar tarefas entre abas ou dispositivos.

**Exemplo hipotético:**

```ts
useEffect(() => {
  console.log("Lista de tarefas atualizada:", tasks);
}, [tasks]);
```

---

## Estrutura de Pastas
```
TO-DO-LIST/
│
├─ src/
│  ├─ components/
│  │  ├─ TodoForm.tsx
│  │  ├─ TodoItem.tsx
│  │  └─ TodoList.tsx
│  ├─ App.tsx
│  └─ index.css
│
├─ package.json
├─ package-lock.json
└─ index.html
```

---

## Como Rodar a Aplicação
1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/jonasssgabriel/TO-DO-LIST.git](https://github.com/jonasssgabriel/TO-DO-LIST.git)
   ```

2. **Entre na pasta do projeto:**
   ```bash
   cd TO-DO-LIST
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Abra no navegador:** `http://localhost:5173`