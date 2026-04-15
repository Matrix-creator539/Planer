import React, { useState } from 'react';
import { Plus, Clock, Zap, Layers } from 'lucide-react';

export default function TaskForm({ onAddTask }) {
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('30');
  const [priority, setPriority] = useState('2');
  const [type, setType] = useState('flexible'); // fixed, flexible, background
  const [startTime, setStartTime] = useState('09:00');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    
    onAddTask({
      id: crypto.randomUUID(),
      name,
      duration: parseInt(duration),
      priority: parseInt(priority),
      type,
      startTime: type === 'fixed' ? startTime : null,
      createdAt: new Date().toISOString()
    });
    
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 flex flex-col gap-4 fade-in">
      <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
        <Plus className="text-primary" /> Nowe Zadanie
      </h2>
      
      <div className="flex flex-col gap-1">
        <label className="text-sm text-muted">Nazwa zadania</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Np. Pisanie raportu..."
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-muted">Czas (min)</label>
          <div className="relative">
            <Clock className="absolute left-3 top-2.5 text-muted w-4 h-4" />
            <input 
              type="number" 
              value={duration} 
              onChange={(e) => setDuration(e.target.value)} 
              className="pl-9 w-full"
            />
          </div>
        </div>
        
        <div className="flex flex-col gap-1">
          <label className="text-sm text-muted">Priorytet (1-3)</label>
          <div className="relative">
            <Zap className="absolute left-3 top-2.5 text-muted w-4 h-4" />
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              className="pl-9 w-full appearance-none bg-white"
            >
              <option value="3">Wysoki</option>
              <option value="2">Średni</option>
              <option value="1">Niski</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-muted">Typ zadania</label>
        <div className="flex gap-2">
          {['flexible', 'fixed', 'background'].map(t => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border transition-all ${
                type === t 
                  ? 'bg-primary/20 border-primary text-primary-dark shadow-sm' 
                  : 'bg-white border-border text-muted hover:border-primary/50'
              }`}
            >
              {t === 'flexible' ? 'Elastyczne' : t === 'fixed' ? 'Stałe' : 'W tle'}
            </button>
          ))}
        </div>
      </div>

      {type === 'fixed' && (
        <div className="flex flex-col gap-1 fade-in">
          <label className="text-sm text-muted">Godzina rozpoczęcia</label>
          <input 
            type="time" 
            value={startTime} 
            onChange={(e) => setStartTime(e.target.value)}
            step="300"
            className="w-full"
          />
        </div>
      )}

      <button 
        type="submit"
        className="mt-4 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-95"
      >
        Dodaj do listy
      </button>
    </form>
  );
}
