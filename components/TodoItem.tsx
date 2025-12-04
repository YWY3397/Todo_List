import React from 'react';
import { Todo } from '../types';
import { Check, Trash2, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string | number, currentStatus: boolean) => void;
  onDelete: (id: string | number) => void;
  isUpdating: boolean;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, isUpdating }) => {
  return (
    <div className={`group flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md ${todo.completed ? 'bg-gray-50' : ''}`}>
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => onToggle(todo.id, todo.completed)}
          disabled={isUpdating}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 text-transparent hover:border-indigo-400'
          }`}
        >
          <Check size={14} strokeWidth={3} />
        </button>
        
        <div className="flex flex-col">
          <span 
            className={`text-base font-medium transition-all duration-200 ${
              todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'
            }`}
          >
            {todo.title}
          </span>
          <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-400">
            <Clock size={10} />
            <span>
              {formatDistanceToNow(todo.createdAt, { addSuffix: true })}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(todo.id);
        }}
        disabled={isUpdating}
        className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
        aria-label="Delete todo"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};