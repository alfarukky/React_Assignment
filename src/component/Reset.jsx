import { useCounter } from '../state/counterContext';

export default function Reset() {
  const { setCount } = useCounter();
  return <button onClick={() => setCount(0)}>Reset</button>;
}
