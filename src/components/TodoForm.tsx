import React, { useState } from 'react';
import { TextField, Button, Stack } from '@mui/material';

interface TodoFormProps {
  addTask: (text: string) => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ addTask }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTask(trimmed);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Nova Tarefa"
          variant="outlined"
          fullWidth
          value={text}
          onChange={(e) => setText(e.target.value)}
          InputProps={{
            style: { color: '#ffffff' }, // texto branco
          }}
          InputLabelProps={{
            style: { color: '#ffffff' }, // label branca
          }}
          placeholder="Digite aqui..."
          sx={{ 
            backgroundColor: '#000000', 
            borderRadius: 1,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#646cff' },
            '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#646cff' },
          }}
        />
        <Button type="submit" variant="contained" color="primary" sx={{ px: 4 }}>
          Adicionar
        </Button>
      </Stack>
    </form>
  );
};

export default TodoForm;
