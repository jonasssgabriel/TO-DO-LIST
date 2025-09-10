import type { Task } from '../types/Task';
import TodoItem from './TodoItem';

interface TodoListProps {
  tasks: Task[];
  toggleTask: (id: number) => void;
}

export default function TodoList({ tasks, toggleTask }: TodoListProps) {
  if (tasks.length === 0) return <p>Nenhuma tarefa adicionada ainda.</p>;

  return (
    <ul>
      {tasks.map(task => (
        <TodoItem key={task.id} task={task} toggleTask={toggleTask} />
      ))}
    </ul>
  );
}
