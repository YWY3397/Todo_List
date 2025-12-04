import React, { useEffect, useState } from 'react';
import { Todo } from './types';
import { todoService } from './services/todoService';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { EmptyState } from './components/EmptyState';
import { ListChecks } from 'lucide-react';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Initial fetch
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await todoService.getAll();
      // Sort: Pending first, then by creation date (newest top)
      const sorted = data.sort((a, b) => {
        if (a.completed === b.completed) {
          return b.createdAt - a.createdAt;
        }
        return a.completed ? 1 : -1;
      });
      setTodos(sorted);
    } catch (error) {
      console.error('Failed to fetch todos', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (title: string) => {
    try {
      setActionLoading(true);
      await todoService.create({ title });
      await fetchTodos();
    } catch (error) {
      console.error('Failed to create todo', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggle = async (id: string | number, currentStatus: boolean) => {
    try {
      // Optimistic update for better UX
      setTodos(prev => prev.map(t => 
        t.id === id ? { ...t, completed: !currentStatus } : t
      ));
      
      await todoService.update(id, { completed: !currentStatus });
      
      // Re-fetch to ensure sync and correct sort order
      fetchTodos();
    } catch (error) {
      console.error('Failed to update todo', error);
      fetchTodos(); // Revert on error
    }
  };

  const handleDelete = async (id: string | number) => {
    // Removed window.confirm to ensure immediate execution and avoid browser blocking
    try {
      // Optimistic update
      setTodos(prev => prev.filter(t => t.id !== id));
      await todoService.delete(id);
    } catch (error) {
      console.error('Failed to delete todo', error);
      fetchTodos();
    }
  };

  const completedCount = todos.filter(t => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8 space-y-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
              <ListChecks className="text-white" size={28} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Tasks</h1>
          </div>
          
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Progress</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{completedCount} <span className="text-gray-400 text-lg font-normal">/ {totalCount}</span></p>
            </div>
            <div className="w-24 h-24 relative flex items-center justify-center">
               {/* Simple Circular Progress using SVG */}
               <svg className="transform -rotate-90 w-20 h-20">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-gray-100"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 36}
                  strokeDashoffset={2 * Math.PI * 36 * ((100 - progress) / 100)}
                  className="text-indigo-600 transition-all duration-1000 ease-out"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-sm font-bold text-gray-700">{progress}%</span>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <TodoInput onSubmit={handleCreate} isLoading={actionLoading} />

        {/* List Section */}
        <div className="space-y-3">
          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-white rounded-xl border border-gray-100"></div>
              ))}
            </div>
          ) : todos.length > 0 ? (
            todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                isUpdating={actionLoading}
              />
            ))
          ) : (
            <EmptyState />
          )}
        </div>

        {/* Footer info */}
        <div className="mt-12 text-center text-sm text-gray-400">
          <p>Frontend implementation for Koa API Assignment</p>
          <p className="mt-1 text-xs text-gray-300">Data is currently persisted in Local Storage</p>
        </div>

      </div>
    </div>
  );
}