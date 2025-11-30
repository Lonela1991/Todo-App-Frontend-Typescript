import { IconButton, List, ListItem, ListItemText } from '@mui/material';
import { CheckCircle, Delete, RadioButtonUnchecked, Star } from '@mui/icons-material';
import type { Category } from '../types/category';
import type { Task } from '../types/task';
import { CategoryChip } from './CategoryChip';

interface TaskListProps {
  tasks: Task[];
  categories: Category[];
  onToggleCompleted: (id: number) => void;
  onToggleImportant: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TaskList = ({
  tasks,
  categories,
  onToggleCompleted,
  onToggleImportant,
  onDelete,
}: TaskListProps) => (
  <List>
    {tasks.map((task) => {
      const category = categories.find((c) => c.id === task.task_category_id) ?? null;

      return (
        <ListItem key={task.id} sx={{ display: 'flex', alignItems: 'center' }} data-cy="task-item">
          <IconButton
            onClick={() => {
              onToggleCompleted(task.id);
            }}
            data-cy="toggle-completed"
          >
            {task.completed ? <CheckCircle color="success" /> : <RadioButtonUnchecked />}
          </IconButton>

          <ListItemText
            primary={task.title}
            sx={{
              textDecoration: task.completed ? 'line-through' : 'none',
              fontWeight: task.important && !task.completed ? 600 : 400,
              ml: 1,
            }}
            data-cy="task-title"
          />

          <CategoryChip category={category} />

          <IconButton
            onClick={() => {
              onToggleImportant(task.id);
            }}
            edge="end"
            sx={{ ml: 1 }}
            data-cy="toggle-important"
          >
            <Star color={task.important ? 'warning' : 'disabled'} />
          </IconButton>

          <IconButton
            onClick={() => {
              onDelete(task.id);
            }}
            sx={{ ml: 1 }}
            edge="end"
            data-cy="delete-task"
          >
            <Delete color="error" />
          </IconButton>
        </ListItem>
      );
    })}
  </List>
);
