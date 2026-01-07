import { useCounter } from '../state/counterContext';

export default function Increment() {
  const { setCount } = useCounter();
  return <button onClick={() => setCount((c) => c + 1)}>+</button>;
}
