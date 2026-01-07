import React, { useState } from 'react';
import { CounterContext } from './state/counterContext';
import Counter from './component/Counter';
import Display from './component/Display';
import Increment from './component/Increment';
import Reset from './component/Reset';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Counter />
      <CounterContext.Provider value={{ count, setCount }}>
        <Display />
        <Increment />
        <Reset />
      </CounterContext.Provider>
    </>
  );
}
