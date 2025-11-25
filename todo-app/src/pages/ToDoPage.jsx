import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Checkbox,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { useGlobalState, GlobalState } from '../GlobalStateAssessment';

export default function TodoPage() {
  const { todos } = useGlobalState();
  const [newTodo, setNewTodo] = useState('');
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo = {
        id: Date.now(),
        text: newTodo,
        completed: false,
      };
      GlobalState.set({ todos: [...(todos || []), todo] });
      setNewTodo('');
    }
  };

  const deleteTodo = (id) => {
    GlobalState.set({
      todos: todos.filter((todo) => todo.id !== id),
    });
  };

  const toggleTodo = (id) => {
    GlobalState.set({
      todos: todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    });
  };

  const openEditDialog = (todo) => {
    setEditingTodo(todo);
    setEditText(todo.text);
    setEditDialogOpen(true);
  };

  const closeEditDialog = () => {
    setEditDialogOpen(false);
    setEditingTodo(null);
    setEditText('');
  };

  const saveTodo = () => {
    if (editText.trim()) {
      GlobalState.set({
        todos: todos.map((todo) =>
          todo.id === editingTodo.id ? { ...todo, text: editText } : todo
        ),
      });
      closeEditDialog();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#333' }}>
        My Tasks
      </Typography>

      <Paper sx={{ p: 3, mb: 3, width: '100%' }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="New Task"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={handleKeyPress}
            variant="outlined"
          />
          <Button
            variant="contained"
            onClick={addTodo}
            startIcon={<AddIcon />}
            sx={{ minWidth: '120px' }}
          >
            Add
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 2, width: '100%' }}>
        {!todos || todos.length === 0 ? (
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
            No tasks yet. Add one to get started!
          </Typography>
        ) : (
          <List>
            {todos.map((todo) => (
              <ListItem
                key={todo.id}
                sx={{
                  bgcolor: todo.completed ? '#f0f0f0' : 'white',
                  mb: 1,
                  borderRadius: 1,
                  border: '1px solid #e0e0e0',
                }}
              >
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  color="primary"
                />
                <ListItemText
                  primary={todo.text}
                  sx={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#999' : 'inherit',
                  }}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => openEditDialog(todo)}
                    sx={{ mr: 1 }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton edge="end" onClick={() => deleteTodo(todo.id)}>
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      <Dialog open={editDialogOpen} onClose={closeEditDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Task</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                saveTodo();
              }
            }}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog}>Cancel</Button>
          <Button onClick={saveTodo} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}