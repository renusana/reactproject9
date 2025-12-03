// Miniprojects 3: Task List

import React, { useState } from 'react';

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Buy Provisions', completed: true },
    { id: 2, title: 'Clean room', completed: false },
    { id: 3, title: 'Pay fees', completed: true },
    { id: 4, title: 'Read a book', completed: false },
  ]);

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', marginLeft: '800px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>Completed Tasks</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.filter(task => task.completed).map(task => (
          <li key={task.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
