import React from 'react';
import TodoItem from './TodoItem';
import type { Task } from '../types/Task';
import { Typography } from '@mui/material';

interface TodoListProps {
  tasks: Task[];
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ tasks, toggleTask, removeTask }) => {
  if (tasks.length === 0) {
    return (
      <Typography sx={{ color: '#ffffff', textAlign: 'center', mt: 2 }}>
        Nenhuma tarefa adicionada ainda.
      </Typography>
    );
  }

  return (
    <>
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          removeTask={removeTask}
        />
      ))}
    </>
  );
};

export default TodoList;
