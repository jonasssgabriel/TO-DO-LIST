import React from 'react';
import type { Task } from '../types/Task';
import { Paper, Checkbox, ListItemText, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

interface TodoItemProps {
  task: Task;
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ task, toggleTask, removeTask }) => {
  return (
    <Paper
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 1.5,
        mb: 1.5,
        backgroundColor: '#1a1a1a',
        borderRadius: 3,
        border: '1px solid #333',
        transition: '0.2s',
        '&:hover': { boxShadow: '0 0 8px rgba(100,110,255,0.3)', transform: 'scale(1.01)' },
        color: '#ffffff' // garante texto branco
      }}
    >
      <Checkbox
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        sx={{ color: '#646cff', '&.Mui-checked': { color: '#646cff' } }}
      />
      <ListItemText
        primary={task.text}
        sx={{
          ml: 1,
          color: '#ffffff',
          textDecoration: task.completed ? 'line-through' : 'none'
        }}
      />
      <IconButton onClick={() => removeTask(task.id)} sx={{ color: '#ff4d4f' }}>
        <DeleteIcon />
      </IconButton>
    </Paper>
  );
};

export default TodoItem;
