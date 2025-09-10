import type { Task } from '../types/Task';

interface TodoItemProps {
  task: Task;
  toggleTask: (id: number) => void;
}

export default function TodoItem({ task, toggleTask }: TodoItemProps) {
  return (
    <li
      onClick={() => toggleTask(task.id)}
      style={{
        textDecoration: task.completed ? 'line-through' : 'none',
        color: task.completed ? 'gray' : 'black',
        cursor: 'pointer'
      }}
    >
      {task.text}
    </li>
  );
}
