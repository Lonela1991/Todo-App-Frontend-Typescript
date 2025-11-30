import { useState, useEffect, type ChangeEvent, type KeyboardEvent } from 'react';
import { Button, Box, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import { Add } from '@mui/icons-material';
import type { SelectChangeEvent } from '@mui/material/Select';
import type { Category } from '../types/category';
import type { Task } from '../types/task';
import { TaskList } from '../components/TaskList';

const categories: Category[] = [
  { id: 1, task_category: 'Arbete' },
  { id: 2, task_category: 'Privat' },
  { id: 3, task_category: 'Skola' },
  { id: 4, task_category: 'Shopping' },
  { id: 5, task_category: 'Viktigt' },
];

const getStoredTasks = (): Task[] => {
  const stored = localStorage.getItem('tasks');
  if (!stored) return [];

  try {
    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) return [];

    const isTask = (obj: unknown): obj is Task => {
      if (typeof obj !== 'object' || obj === null) return false;
      const o = obj as Record<string, unknown>;
      return (
        typeof o.id === 'number' &&
        typeof o.title === 'string' &&
        typeof o.completed === 'boolean' &&
        typeof o.important === 'boolean' &&
        (o.task_category_id === undefined ||
          o.task_category_id === null ||
          typeof o.task_category_id === 'number')
      );
    };

    return parsed.filter(isTask);
  } catch {
    return [];
  }
};

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>(getStoredTasks);
  const [input, setInput] = useState<string>('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') addTaskHandler();
  };

  const addTaskHandler = () => {
    if (!input.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: input.trim(),
      completed: false,
      important: false,
      task_category_id: selectedCategoryId,
    };

    setTasks([newTask, ...tasks]);
    setInput('');
    setSelectedCategoryId(null);
  };

  const toggleCompleted = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const toggleImportant = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, important: !t.important } : t)));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        bgcolor: 'grey.100',
        p: 2,
      }}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 800,
          p: 3,
          mt: 2,
          display: 'flex',
          flexDirection: 'column',
        }}
        elevation={3}
        data-cy="todo-app"
      >
        <Typography variant="h4" align="center" gutterBottom>
          Mina uppgifter
        </Typography>

        <Box sx={{ display: 'flex', mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Lägg till ny uppgift..."
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            data-cy="task-input"
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Select
            fullWidth
            displayEmpty
            value={selectedCategoryId === null ? '' : String(selectedCategoryId)}
            onChange={(e: SelectChangeEvent) => {
              setSelectedCategoryId(e.target.value === '' ? null : Number(e.target.value));
            }}
            data-cy="category-select"
          >
            <MenuItem value="" disabled>
              Välj kategori
            </MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.id} value={String(c.id)} data-cy={`category-${String(c.id)}`}>
                {c.task_category}
              </MenuItem>
            ))}
          </Select>
          <Button
            variant="contained"
            onClick={addTaskHandler}
            sx={{ flexShrink: 0, whiteSpace: 'nowrap' }}
            data-cy="add-task-btn"
          >
            <Add sx={{ mr: 1 }} />
            Lägg till
          </Button>
        </Box>

        <Box data-cy="task-list">
          {tasks.length === 0 ? (
            <Typography align="center" color="text.secondary" sx={{ mt: 2 }} data-cy="empty-state">
              Inga uppgifter än. Lägg till en ovan!
            </Typography>
          ) : (
            <TaskList
              tasks={tasks}
              categories={categories}
              onToggleCompleted={toggleCompleted}
              onToggleImportant={toggleImportant}
              onDelete={deleteTask}
            />
          )}
        </Box>
      </Paper>
    </Box>
  );
}
