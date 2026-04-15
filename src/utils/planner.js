/**
 * Intelligent Planner Algorithm
 * 1. Fixed Tasks first.
 * 2. Background Tasks (don't block time, but visible).
 * 3. Flexible Tasks sorted by priority.
 * 4. Add 15 min breaks between flexible tasks.
 */

export const planDay = (tasks = [], config = { startHour: 8, endHour: 22, breakMinutes: 15 }) => {
  const { startHour, endHour, breakMinutes } = config;
  const totalMinutes = (endHour - startHour) * 60;
  
  if (!tasks || tasks.length === 0) return [];

  // Sort tasks
  const fixedTasks = tasks.filter(t => t.type === 'fixed').sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
  const flexTasks = tasks.filter(t => t.type === 'flexible').sort((a, b) => b.priority - a.priority || b.duration - a.duration);
  const backgroundTasks = tasks.filter(t => t.type === 'background');

  let schedule = [];

  // Occupation map
  const occupied = new Array(totalMinutes + 60).fill(false);

  // 1. Process Fixed Tasks
  fixedTasks.forEach(t => {
    const startMin = timeToMinutes(t.startTime) - (startHour * 60);
    const duration = parseInt(t.duration) || 30;
    const endMin = startMin + duration;
    
    if (startMin >= 0 && startMin < totalMinutes) {
      schedule.push({ ...t, startMin, endMin });
      for (let i = startMin; i < endMin; i++) {
        if (i >= 0 && i < occupied.length) occupied[i] = true;
      }
    } else {
      schedule.push({ ...t, unscheduled: true });
    }
  });

  // 2. Process Flex Tasks
  flexTasks.forEach(t => {
    const duration = parseInt(t.duration) || 30;
    let found = false;
    
    for (let i = 0; i <= totalMinutes - duration; i++) {
      let canFit = true;
      // Also check break after
      for (let j = 0; j < duration + breakMinutes; j++) {
        if (occupied[i + j]) {
          canFit = false;
          break;
        }
      }

      if (canFit) {
        const startMin = i;
        const endMin = i + duration;
        schedule.push({ ...t, startMin, endMin });
        
        for (let j = 0; j < duration + breakMinutes; j++) {
          if (i + j < occupied.length) occupied[i + j] = true;
        }
        found = true;
        break;
      }
    }
    
    if (!found) schedule.push({ ...t, unscheduled: true });
  });

  // 3. Process Background Tasks
  backgroundTasks.forEach(t => {
     schedule.push({ ...t, startMin: 0, endMin: parseInt(t.duration) || 30 });
  });

  return schedule;
};

export const timeToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

export const minutesToTime = (totalMin, startHour = 0) => {
  const absMin = totalMin + (startHour * 60);
  const h = Math.floor(absMin / 60);
  const m = absMin % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};
