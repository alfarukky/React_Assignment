import React, { useState } from 'react';
import Counter from './component/Counter';
import Display from './component/Display';
import Increment from './component/Increment';
import Reset from './component/Reset';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Counter />
      <Display count={count} />
      <Increment setCount={setCount} />
      <Reset setCount={setCount} />
    </>
  );
}
