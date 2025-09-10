import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import type { Task } from './types/Task';
import { Container, Typography, Paper, LinearProgress, Box, Button, Stack } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedPercentage = tasks.length === 0 ? 0 : (tasks.filter(t => t.completed).length / tasks.length) * 100;

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper
        sx={{
          p: 5,
          borderRadius: 4,
          boxShadow: '0 4px 10px rgba(100,100,100,0.5)',
          backgroundColor: '#1a1a1a',
          border: '1px solid #333',
          color: '#ffffff', // garante que todo texto dentro da janela seja branco
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          textAlign="center"
          fontWeight={700}
          sx={{ mb: 2 }}
        >
          To-Do-List
        </Typography>

        <Stack direction="row" justifyContent="center" sx={{ mb: 4 }}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<GitHubIcon />}
            href="https://github.com/jonasssgabriel"
            target="_blank"
            sx={{
              borderColor: '#646cff',
              color: '#ffffff',
              '&:hover': { backgroundColor: '#2a2a2a', borderColor: '#646cff' }
            }}
          >
            Meu GitHub
          </Button>
        </Stack>

        <TodoForm addTask={addTask} />

        {tasks.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" color="#ffffff">
              Progresso: {Math.round(completedPercentage)}%
            </Typography>
            <LinearProgress
              variant="determinate"
              value={completedPercentage}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: '#333',
                '& .MuiLinearProgress-bar': { backgroundColor: '#646cff' },
              }}
            />
          </Box>
        )}

        <TodoList tasks={tasks} toggleTask={toggleTask} removeTask={removeTask} />
      </Paper>
    </Container>
  );
};

export default App;
