export default function Reset({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>;
}
