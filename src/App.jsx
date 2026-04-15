import React, { useState, useEffect, useMemo } from 'react';
import TaskForm from './components/TaskForm';
import Timeline from './components/Timeline';
import { planDay } from './utils/planner';
import { Calendar, Sparkles, Trash2, Info } from 'lucide-react';

function App() {
  // Load from LocalStorage or empty array
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('planner_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist to LocalStorage
  useEffect(() => {
    localStorage.setItem('planner_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const removeTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearTasks = () => {
    setTasks([]);
    localStorage.removeItem('planner_tasks');
  };

  // Generate the optimized schedule
  // We use useMemo to avoid recalculating on every render unless tasks change
  const schedule = useMemo(() => {
    return planDay(tasks);
  }, [tasks]);

  return (
    <div className="min-h-screen py-8 px-4 md:px-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass-card p-6 fade-in">
        <div className="flex items-center gap-4 min-w-0">
          <div className="bg-primary/20 p-3 rounded-2xl shrink-0">
            <Calendar className="text-primary w-8 h-8" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl md:text-2xl font-bold text-text-main truncate">Inteligentny Układacz</h1>
            <p className="text-xs md:text-sm text-text-muted flex items-center gap-1">
              <Sparkles size={14} className="text-primary" /> Twój asystent produktywności
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 shrink-0">
          <button 
            onClick={clearTasks}
            className="px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-lg transition-all flex items-center gap-2 border border-red-100"
          >
            <Trash2 size={16} /> Wyczyść plan
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Input */}
        <div className="lg:col-span-4 space-y-6">
          <TaskForm onAddTask={addTask} />
          
          <div className="glass-card p-4 text-xs text-muted flex gap-3 leading-relaxed">
            <Info className="flex-shrink-0 text-primary" size={16} />
            <p>
              <strong>Jak to działa?</strong> Wpisz swoje zadania, określ ich czas i priorytet. 
              Nasz inteligentny algorytm ułoży je tak, abyś był jak najbardziej efektywny, 
              dodając 15-minutowe przerwy na regenerację.
            </p>
          </div>
        </div>

        {/* Right Side: Timeline */}
        <div className="lg:col-span-8">
          <Timeline 
            schedule={schedule} 
            onRemoveTask={removeTask} 
          />
        </div>
      </main>

      <footer className="text-center py-8 text-text-muted text-sm pb-12">
        &copy; 2025 Intelligent Planner &bull; Created with 💚 for Productivity
      </footer>
    </div>
  );
}

export default App;
