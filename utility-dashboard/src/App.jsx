import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Feature 1: Counter</h2>
      <h1>{count}</h1>
      {count === 0 && <p>Minimum limit reached</p>}
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);

  const generate = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div>
      <h2>Feature 2: Random Number Generator</h2>
      {number === null ? <p>No number generated yet</p> : <h1>{number}</h1>}
      <button onClick={generate}>Generate Random Number</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>React Utility Dashboard</h1>
      <Counter />
      <RandomNumberGenerator />
    </div>
  );
}

export default App;
