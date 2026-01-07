export default function Increment({ setCount }) {
  return <button onClick={() => setCount((c) => c + 1)}>+</button>;
}
