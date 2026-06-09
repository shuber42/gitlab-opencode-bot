import { Router } from 'express';
import { todosService } from '../services/todos.js';

const router = Router();

// POST /api/todos - Create a new TODO
router.post('/todos', (req, res) => {
  const { title, description } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required and must be a string' });
  }
  const todo = todosService.addTodo({ title, description });
  return res.status(201).json(todo);
});

// GET /api/todos - List all TODOs
router.get('/todos', (_req, res) => {
  const todos = todosService.getAllTodos();
  return res.json(todos);
});

// GET /api/todos/:id - Get a single TODO
router.get('/todos/:id', (req, res) => {
  const todo = todosService.getTodo(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: 'TODO not found' });
  }
  return res.json(todo);
});

// PUT /api/todos/:id - Update a TODO
router.put('/todos/:id', (req, res) => {
  const { title, description, completed } = req.body;
  const todo = todosService.getTodo(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: 'TODO not found' });
  }

  const updates = {};
  if (title !== undefined) updates.title = title;
  if (description !== undefined) updates.description = description;
  if (completed !== undefined) updates.completed = !!completed;

  const updated = todosService.updateTodo(req.params.id, updates);
  return res.json(updated);
});

// PUT /api/todos/:id/toggle - Toggle TODO completion status
router.put('/todos/:id/toggle', (req, res) => {
  const existing = todosService.getTodo(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'TODO not found' });
  }

  const updated = todosService.updateTodo(req.params.id, { completed: !existing.completed });
  return res.json(updated);
});

// DELETE /api/todos/:id - Delete a TODO
router.delete('/todos/:id', (req, res) => {
  const deleted = todosService.deleteTodo(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'TODO not found' });
  }
  return res.json({ message: 'TODO deleted' });
});

export default router;
