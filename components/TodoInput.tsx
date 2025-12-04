import React, { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';

interface TodoInputProps {
  onSubmit: (title: string) => Promise<void>;
  isLoading: boolean;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onSubmit, isLoading }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isLoading) return;

    await onSubmit(title);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-8">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        disabled={isLoading}
        className="w-full px-5 py-4 pl-5 pr-14 text-lg bg-white border-2 border-transparent rounded-2xl shadow-lg shadow-indigo-100/50 focus:border-indigo-500 focus:ring-0 focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-gray-800"
      />
      <button
        type="submit"
        disabled={!title.trim() || isLoading}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-all duration-200 shadow-md shadow-indigo-200"
      >
        {isLoading ? (
          <Loader2 size={24} className="animate-spin" />
        ) : (
          <Plus size={24} />
        )}
      </button>
    </form>
  );
};