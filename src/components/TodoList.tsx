import React from 'react';
import { AnimatePresence } from 'framer-motion';
import type { Todo } from '../types';
import TodoItem from './TodoItem';
import { ClipboardList } from 'lucide-react';

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, newText: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onUpdate }) => {
    if (todos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <ClipboardList className="w-10 h-10 text-slate-500" />
                </div>
                <h3 className="text-xl font-semibold text-white/80">No tasks yet</h3>
                <p className="text-slate-500 mt-2">Add your first task to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-3 pb-20">
            <AnimatePresence mode="popLayout">
                {todos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        onUpdate={onUpdate}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default TodoList;
