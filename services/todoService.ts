import { Todo, CreateTodoDto, UpdateTodoDto } from '../types';

// STORAGE KEY for LocalStorage (Simulates data/todos.json)
const STORAGE_KEY = 'koa-todo-api-data';

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- MOCK IMPLEMENTATION (Current) ---
// This simulates the backend behavior described in the prompt so the UI works immediately.

export const todoService = {
  // GET /api/todos
  async getAll(): Promise<Todo[]> {
    await delay(300); // Simulate network latency
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  // POST /api/todos
  async create(dto: CreateTodoDto): Promise<Todo> {
    await delay(300);
    const todos = await this.getAll();
    
    const newTodo: Todo = {
      id: Date.now(), // Simulating `Date.now()` id generation from controller
      title: dto.title,
      completed: false,
      createdAt: Date.now(),
    };

    const updatedTodos = [...todos, newTodo];
    this.save(updatedTodos);
    return newTodo;
  },

  // POST /api/todos/:id (Update)
  async update(id: string | number, dto: UpdateTodoDto): Promise<Todo | null> {
    await delay(200);
    const todos = await this.getAll();
    const index = todos.findIndex(t => t.id.toString() === id.toString());
    
    if (index === -1) return null;

    const updatedTodo = { ...todos[index], ...dto };
    todos[index] = updatedTodo;
    
    this.save(todos);
    return updatedTodo;
  },

  // GET /api/todos/:id (Delete - per prompt requirements)
  // Note: Standard REST usually uses DELETE method, but prompt specified GET for delete.
  async delete(id: string | number): Promise<boolean> {
    await delay(200);
    const todos = await this.getAll();
    const filteredTodos = todos.filter(t => t.id.toString() !== id.toString());
    
    if (todos.length === filteredTodos.length) return false;

    this.save(filteredTodos);
    return true;
  },

  // Internal helper to write to storage (Simulates utils/file.js writeTodos)
  save(todos: Todo[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }
};

/* 
// --- REAL IMPLEMENTATION (Future) ---
// Switch to this when your Koa backend is running at http://localhost:3000

const API_URL = 'http://localhost:3000/api/todos';

export const realTodoService = {
  async getAll(): Promise<Todo[]> {
    const res = await fetch(API_URL);
    return res.json();
  },
  async create(dto: CreateTodoDto): Promise<Todo> {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    return res.json();
  },
  async update(id: string | number, dto: UpdateTodoDto): Promise<Todo> {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    return res.json();
  },
  async delete(id: string | number): Promise<boolean> {
    // The prompt specified GET for delete
    await fetch(`${API_URL}/${id}`);
    return true;
  }
};
*/