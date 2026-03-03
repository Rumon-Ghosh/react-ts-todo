import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, CheckCircle, Circle, Edit3, X, Save } from 'lucide-react';
import type { Todo } from '../types';
import { cn } from '../utils/cn';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, newText: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleUpdate = () => {
        if (editText.trim() && editText !== todo.text) {
            onUpdate(todo.id, editText.trim());
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className={cn(
                "glass-card p-4 rounded-2xl flex items-center gap-4 group transition-all duration-300",
                todo.status === 'completed' ? "opacity-60 bg-white/5" : "hover:bg-white/10"
            )}
        >
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onToggle(todo.id)}
                className={cn(
                    "shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                    todo.status === 'completed' ? "text-green-400" : "text-slate-400 hover:text-blue-400"
                )}
            >
                {todo.status === 'completed' ? (
                    <CheckCircle className="w-6 h-6 fill-green-400/20" />
                ) : (
                    <Circle className="w-6 h-6" />
                )}
            </motion.button>

            <div className="flex-1 min-w-0">
                <AnimatePresence mode="wait">
                    {isEditing ? (
                        <motion.div
                            key="editing"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="flex items-center gap-2"
                        >
                            <input
                                type="text"
                                autoFocus
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
                                className="w-full bg-white/10 border border-blue-500/50 rounded-lg px-3 py-1 text-white focus:outline-none"
                            />
                            <button onClick={handleUpdate} className="text-green-400 hover:text-green-300 p-1">
                                <Save className="w-5 h-5" />
                            </button>
                            <button onClick={handleCancel} className="text-red-400 hover:text-red-300 p-1">
                                <X className="w-5 h-5" />
                            </button>
                        </motion.div>
                    ) : (
                        <motion.p
                            key="text"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={cn(
                                "text-lg font-medium truncate transition-all",
                                todo.status === 'completed' && "line-through text-slate-500"
                            )}
                        >
                            {todo.text}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="p-2 text-slate-400 hover:text-blue-400 rounded-xl hover:bg-white/5 transition-all"
                    >
                        <Edit3 className="w-5 h-5" />
                    </button>
                )}
                <button
                    onClick={() => onDelete(todo.id)}
                    className="p-2 text-slate-400 hover:text-red-400 rounded-xl hover:bg-white/5 transition-all"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
};

export default TodoItem;
