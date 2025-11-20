import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import {
  Button,
  Box,
  Chip,
  IconButton,
  List,
  ListItem,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  ListItemText,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import StarIcon from "@mui/icons-material/Star";
import { type Category } from "../types/category";
import { type Task } from "../types/task";

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState<string>("");
  const [categories] = useState<Category[]>([
    { id: 1, task_category: "Arbete" },
    { id: 2, task_category: "Privat" },
    { id: 3, task_category: "Skola" },
    { id: 4, task_category: "Shopping" },
    { id: 5, task_category: "Viktigt" },
  ]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) =>
    setInput(e.target.value);
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") addTaskHandler();
  };

  const addTaskHandler = () => {
    if (!input.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: input,
      completed: false,
      important: false,
      task_category_id: selectedCategoryId,
    };

    setTasks([newTask, ...tasks]);
    setInput("");
    setSelectedCategoryId(null);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        bgcolor: "grey.100",
        p: 2,
      }}
    >
      <Paper
        sx={{
          width: "100%",
          maxWidth: 800,
          p: 3,
          mt: 2,
          display: "flex",
          flexDirection: "column",
        }}
        elevation={3}
      >
        <Typography variant="h4" align="center" gutterBottom>
          Mina uppgifter
        </Typography>

        <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Lägg till ny uppgift..."
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
        </Box>

        <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
          <Select fullWidth displayEmpty value={selectedCategoryId || ""}>
            <MenuItem value="">Välj kategori</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.id}>{c.task_category}</MenuItem>
            ))}
          </Select>
          <Button
            variant="contained"
            onClick={addTaskHandler}
            sx={{ flexShrink: 0, whiteSpace: "nowrap" }}
          >
            <AddIcon sx={{ mr: 1 }} />
            Lägg till
          </Button>
        </Box>

        <Box>
          {tasks.length === 0 && (
            <Typography align="center" color="textSecondary" sx={{ mt: 2 }}>
              Inga uppgifter än. Lägg till en ovan!
            </Typography>
          )}

          <List>
            {tasks.map((task) => (
              <ListItem
                key={task.id}
                sx={{ display: "flex", alignItems: "center" }}
              >
                <IconButton>
                  {task.completed ? (
                    <CheckCircleIcon color="success" />
                  ) : (
                    <RadioButtonUncheckedIcon />
                  )}
                </IconButton>

                <ListItemText
                  primary={task.title}
                  sx={{
                    textDecoration: task.completed ? "line-through" : "none",
                    fontWeight: task.important && !task.completed ? 600 : 400,
                    ml: 1,
                  }}
                />

                {task.task_category_id && (
                  <Chip
                    size="small"
                    label={
                      categories.find((c) => c.id === task.task_category_id)
                        ?.task_category
                    }
                    sx={{ ml: 1 }}
                  />
                )}

                <IconButton edge="end">
                  <StarIcon color={task.important ? "warning" : "disabled"} />
                </IconButton>

                <IconButton edge="end" sx={{ ml: 3 }}>
                  <DeleteIcon color="error" />
                </IconButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Paper>
    </Box>
  );
}
