export default function Increment({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'increment' })}>+</button>;
}
