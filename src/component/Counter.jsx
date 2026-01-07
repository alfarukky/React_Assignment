// Question 1
import React, { useState } from 'react';
export default function Counter() {
  const [count, setCount] = useState(0);
  const incrementTwice = () => {
    setCount(count + 1);
    setCount(count + 1);
  };
  return (
    <div>
      <h1>Question 1</h1>
      <h1>Count: {count}</h1>
      <button
        style={{
          background: '#6c757d',
          padding: '6px 4px',
          color: '#fff',
          border: 'none',
          borderRadius: '3px',
          cursor: 'pointer',
        }}
        onClick={incrementTwice}
      >
        Increment Twice
      </button>
      <h1>==========================</h1>
    </div>
  );
}
