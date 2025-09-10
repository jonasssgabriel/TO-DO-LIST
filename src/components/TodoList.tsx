import React from 'react';
import type { Task } from '../types/Task';
import TodoItem from './TodoItem';
import { List, Typography } from '@mui/material';

interface TodoListProps {
  tasks: Task[];
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ tasks, toggleTask, removeTask }) => {
  if (tasks.length === 0) {
    return <Typography variant="subtitle1">Nenhuma tarefa adicionada ainda.</Typography>;
  }

  return (
    <List>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          removeTask={removeTask}
        />
      ))}
    </List>
  );
};

export default TodoList;
