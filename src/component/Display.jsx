import { useCounter } from '../state/counterContext';

export default function Display() {
  const { count } = useCounter();
  return <h2>Count: {count}</h2>;
}
