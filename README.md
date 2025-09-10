# To-Do List React + TypeScript

## Sobre o Projeto
Aplicação simples de To-Do List. Permite adicionar tarefas, marcá-las como concluídas e ver a lista na tela. Não possui persistência, dados somem ao atualizar.

## Tecnologias Utilizadas
- React
- TypeScript
- Vite

## Estrutura de Componentes
- **App**: Componente principal que gerencia o estado das tarefas.
- **TodoForm**: Formulário para adicionar novas tarefas.
- **TodoList**: Lista de tarefas.
- **TodoItem**: Item individual da lista.

## Gerenciamento de Estado (useState)
- : Array de tarefas.
- Cada item possui uid=197610(jonas) gid=197610 groups=197610,  e .

## Tipagem com TypeScript
```ts
export interface Task {
  id: number;
  text: string;
  completed: boolean;
}
```

