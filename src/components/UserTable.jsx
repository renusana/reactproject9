// Miniprojects 2: User Table 

import React, { useState } from 'react';

const UserTable = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 22 },
    { id: 4, name: 'Diana', age: 28 },
  ]);

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', marginLeft: '800px' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>User Table</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem', textAlign: 'left' }}>Name</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem', textAlign: 'left' }}>Age</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <React.Fragment key={user.id}>
              <tr>
                <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{user.name}</td>
                <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{user.age}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
