import React, { useState } from 'react';
export default function Counter() {
  const [count, setCount] = useState(0);
  return <section><h1>Counter</h1><p className="count">{count}</p>
    <div className="actions">
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <button onClick={() => setCount(c => c - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  </section>;
}
