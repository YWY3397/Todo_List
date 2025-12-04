import React from 'react';
import { ClipboardList } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="bg-indigo-50 p-4 rounded-full mb-4">
        <ClipboardList size={32} className="text-indigo-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">No tasks yet</h3>
      <p className="text-gray-500 max-w-xs mx-auto">
        Add your first task above to get started with your day.
      </p>
    </div>
  );
};