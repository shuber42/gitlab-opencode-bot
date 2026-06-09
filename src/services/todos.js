const todos = new Map();
let nextId = 1;

function reset() {
  todos.clear();
  nextId = 1;
}

function addTodo(data) {
  if (!data || typeof data.title !== 'string' || !data.title.trim()) {
    throw new Error('title is required and must be a non-empty string');
  }

  const id = String(nextId++);
  const now = new Date().toISOString();
  const todo = {
    id,
    title: data.title.trim(),
    description: (data.description && typeof data.description === 'string') ? data.description.trim() : '',
    completed: false,
    created_at: now,
    updated_at: now,
  };
  todos.set(id, todo);
  return structuredClone(todo);
}

function getAllTodos() {
  const arr = Array.from(todos.values());
  return arr.map((t) => structuredClone(t));
}

function getTodo(id) {
  const todo = todos.get(String(id));
  if (!todo) return null;
  return structuredClone(todo);
}

function updateTodo(id, updates) {
  if (!updates || typeof updates !== 'object') return null;

  const existing = todos.get(String(id));
  if (!existing) return null;

  const updated = structuredClone(existing);
  if (updates.title !== undefined) {
    if (typeof updates.title !== 'string' || !updates.title.trim()) {
      if (updates.title === '') return null;
    } else {
      updated.title = updates.title.trim();
    }
  }

  if (updates.description !== undefined) {
    if (typeof updates.description === 'string') {
      updated.description = updates.description.trim();
    }
  }

  if (updates.completed !== undefined) {
    updated.completed = !!updates.completed;
  }

  updated.id = existing.id;
  updated.created_at = existing.created_at;
  updated.updated_at = new Date().toISOString();
  todos.set(String(id), updated);
  return structuredClone(updated);
}

function deleteTodo(id) {
  if (!todos.has(String(id))) return false;
  todos.delete(String(id));
  return true;
}

export const todosMap = todos;
export const resetTodos = () => { todos.clear(); nextId = 1; };
export const todosService = { addTodo, getAllTodos, getTodo, updateTodo, deleteTodo };
