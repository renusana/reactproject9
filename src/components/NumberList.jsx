// MiniProjects 4: Number List

import React, { useState } from 'react';

const NumberList = () => {
  const [numbers, setNumbers] = useState(
    Array.from({ length: 10 }, () => Math.floor(Math.random() * 100))
  );

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', marginLeft: '800px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>Numbers Lesser Than 50</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {numbers.filter(num => num < 50).map((num, index) => (
          <li key={index} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NumberList;
