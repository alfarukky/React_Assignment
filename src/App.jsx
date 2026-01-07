import { useReducer } from 'react';
import { counterReducer } from './state/reducer';
import Counter from './component/Counter';
import Display from './component/Display';
import Increment from './component/Increment';
import Reset from './component/Reset';

export default function App() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <>
      <Counter />
      <Display count={state.count} />
      <Increment dispatch={dispatch} />
      <Reset dispatch={dispatch} />
    </>
  );
}
