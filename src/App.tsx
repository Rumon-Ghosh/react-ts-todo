import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Todo } from './types';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import { Layout, CheckCircle2, ListTodo, Search } from 'lucide-react';
import { cn } from './utils/cn';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      status: 'pending',
      createdAt: Date.now(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, status: todo.status === 'pending' ? 'completed' : 'pending' }
          : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id: string, newText: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  const filteredTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        if (filter === 'pending') return todo.status === 'pending';
        if (filter === 'completed') return todo.status === 'completed';
        return true;
      })
      .filter((todo) =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [todos, filter, searchQuery]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.status === 'completed').length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [todos]);

  return (
    <div className="min-h-screen gradient-bg text-white selection:bg-blue-500/30">
      <div className="max-w-2xl mx-auto px-4 py-12 md:py-24">
        {/* Header */}
        <header className="mb-12 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 justify-center md:justify-start mb-4"
          >
            <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/40">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50 tracking-tight">
              TaskFlow
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            Streamline your productivity with elegance.
          </motion.p>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, icon: ListTodo, color: 'text-blue-400' },
            { label: 'Pending', value: stats.pending, icon: Layout, color: 'text-amber-400' },
            { label: 'Done', value: stats.completed, icon: CheckCircle2, color: 'text-green-400' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="glass-card p-4 rounded-3xl text-center"
            >
              <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <AddTodo onAdd={addTodo} />

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
          <div className="flex bg-white/5 p-1 rounded-xl glass border border-white/5 w-full md:w-auto">
            {['all', 'pending', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={cn(
                  "flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                  filter === f ? "bg-white/10 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500/50 transition-all placeholder-slate-600"
            />
          </div>
        </div>

        {/* List */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      </div>

      {/* Footer / Credits */}
      <footer className="fixed bottom-0 left-0 right-0 p-8 glass-card border-t-0 bg-transparent pointer-events-none">
        <div className="max-w-2xl mx-auto flex justify-between items-center opacity-40 text-[10px] uppercase tracking-[0.2em] font-bold">
          <div>Built with React & TypeScript</div>
          <div>{new Date().getFullYear()} © TaskFlow</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
