// Miniproject 1: Fruit list 

import React, { useState } from "react";

const Fruit = () => {
    const [fruits, setFruits] = useState([
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
        { id: 3, name: "Cherry" },
        { id: 4, name: "Date" },
    ]);

    const [newFruit, setNewFruit] = useState("");

    const addFruit = () => {
        const name = newFruit.trim();
        if (!name) return;
        const nextId = fruits.length ? Math.max(...fruits.map(f => f.id)) + 1 : 1;
        setFruits([...fruits, { id: nextId, name }]);
        setNewFruit("");
    };

    const removeFruit = (id) => {
        setFruits(fruits.filter(f => f.id !== id));
    };

    const containerStyle = {
        maxWidth: '28rem',
        margin: '2rem auto',
        marginLeft: '800px',
        padding: '1.5rem',
        border: '1px solid #e5e7eb',
        borderRadius: '1rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    };

    const listItemStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f9fafb',
        padding: '0.75rem',
        borderRadius: '0.5rem'
    };

    const buttonStyle = {
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        border: '1px solid #d1d5db',
        cursor: 'pointer'
    };

    const addButtonStyle = {
        padding: '0.5rem 1rem',
        borderRadius: '0.5rem',
        backgroundColor: '#facc15',
        fontWeight: '600',
        cursor: 'pointer'
    };

    const inputStyle = {
        flex: 1,
        padding: '0.5rem',
        border: '1px solid #d1d5db',
        borderRadius: '0.5rem'
    };

    return (
        <div style={containerStyle}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>Fruit List</h2>
            <ul style={{ marginBottom: '1rem' }}>
                {fruits.map(fruit => (
                    <React.Fragment key={fruit.id}>
                        <li style={listItemStyle}>
                            <span>{fruit.name}</span>
                            <button onClick={() => removeFruit(fruit.id)} style={buttonStyle}>
                                Remove
                            </button>
                        </li>
                    </React.Fragment>
                ))}
            </ul>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                    value={newFruit}
                    onChange={(e) => setNewFruit(e.target.value)}
                    placeholder="Add a fruit"
                    style={inputStyle}
                />
                <button onClick={addFruit} style={addButtonStyle}>
                    Add
                </button>
            </div>
        </div>
    );
};

export default Fruit;
