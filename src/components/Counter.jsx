import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000); // Increments every 1 second
    } else {
      clearInterval(interval);
    }

    // Cleanup the interval when the component unmounts or isActive changes
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="counter-box">
      <h2>Counter: {count}</h2>

      {/* Start / stop Toggle */}
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? 'Stop' : 'Start'}
      </button>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => { setCount(0); setIsActive(false); }}>
        Reset
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

export default Counter;