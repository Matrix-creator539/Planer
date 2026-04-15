import React from 'react';
import { minutesToTime } from '../utils/planner';
import { CheckCircle2, AlertCircle, Clock, Trash2 } from 'lucide-react';

export default function Timeline({ schedule, onRemoveTask }) {
  const startHour = 8;
  const endHour = 22;
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i);

  const scheduledTasks = schedule.filter(t => !t.unscheduled);
  const unscheduledTasks = schedule.filter(t => t.unscheduled);

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="glass-card p-6 flex-1 flex flex-col gap-6 fade-in overflow-hidden relative min-h-[600px]">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="text-primary" /> Twój Plan Dnia
          </h2>
          <div className="flex items-center gap-2">
             <span className="text-xs font-medium text-text-muted bg-white/50 px-3 py-1 rounded-full border border-border">
              {scheduledTasks.length} zaplanowanych
            </span>
          </div>
        </div>

        <div className="relative flex-1 overflow-y-auto pr-4 custom-scrollbar">
          {/* Main Timeline Body */}
          <div className="relative" style={{ height: `${(endHour - startHour) * 80}px` }}>
            {/* Hour Grid lines */}
            <div className="absolute inset-0 pointer-events-none">
              {hours.map(hour => (
                <div 
                  key={hour} 
                  className="border-t border-border/50 relative"
                  style={{ height: '80px' }}
                >
                  <span className="absolute -top-3 left-0 text-[11px] text-text-muted font-bold font-mono bg-bg-main pr-1 uppercase">
                    {hour.toString().padStart(2, '0')}:00
                  </span>
                </div>
              ))}
            </div>

            {/* Scheduled Tasks */}
            <div className="relative ml-16 h-full">
              {scheduledTasks.map((task, idx) => {
                const top = (task.startMin / 60) * 80;
                const height = Math.max((task.duration / 60) * 80, 40);
                
                // Overlap detection
                const siblings = scheduledTasks.filter(t => 
                  t.id !== task.id &&
                  ((t.startMin >= task.startMin && t.startMin < task.endMin) ||
                   (task.startMin >= t.startMin && task.startMin < t.endMin))
                );

                const overlapCount = siblings.length;
                const myIndex = scheduledTasks.indexOf(task);
                const orderInOverlap = siblings.filter(t => scheduledTasks.indexOf(t) < myIndex).length;
                
                const widthPercent = overlapCount > 0 ? (100 / (overlapCount + 1)) : 100;
                const leftPercent = overlapCount > 0 ? (orderInOverlap * widthPercent) : 0;

                const typeStyles = {
                  fixed: 'bg-blue-100 border-blue-300 text-blue-900 shadow-blue-100/50',
                  background: 'bg-purple-100 border-purple-300 text-purple-900 border-dashed opacity-80 z-5',
                  flexible: 'bg-emerald-100 border-emerald-300 text-emerald-900 shadow-emerald-100/50'
                };
                
                return (
                  <div 
                    key={task.id}
                    className={`absolute p-3 rounded-xl border-2 transition-all hover:scale-[1.01] hover:shadow-xl group z-10 flex flex-col justify-between ${typeStyles[task.type] || typeStyles.flexible}`}
                    style={{ 
                      top: `${top}px`, 
                      height: `${height}px`,
                      width: `${widthPercent}%`,
                      left: `${leftPercent}%`,
                      zIndex: task.type === 'background' ? 5 : 10
                    }}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] font-black uppercase tracking-widest opacity-70 flex items-center gap-1 mb-0.5">
                          <Clock size={10} />
                          {minutesToTime(task.startMin, startHour)} - {minutesToTime(task.endMin, startHour)}
                          {task.type === 'background' && (
                            <span className="bg-purple-200 px-1 rounded-sm text-[8px]">W TLE</span>
                          )}
                        </div>
                        <div className="font-bold text-sm leading-tight truncate">{task.name}</div>
                      </div>
                      <button 
                        onClick={() => onRemoveTask(task.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-black/10 rounded-full transition-all flex items-center justify-center shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Unscheduled Tasks List */}
      {unscheduledTasks.length > 0 && (
        <div className="glass-card p-5 border-l-4 border-l-red-400 fade-in">
          <h3 className="text-sm font-bold text-red-600 flex items-center gap-2 mb-3">
            <AlertCircle size={16} /> Nie udało się zmieścić w grafiku:
          </h3>
          <div className="flex flex-wrap gap-2">
            {unscheduledTasks.map(task => (
              <div key={task.id} className="bg-red-50 border border-red-200 text-red-800 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                <span className="opacity-60">{task.duration} min</span>
                <span>{task.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
