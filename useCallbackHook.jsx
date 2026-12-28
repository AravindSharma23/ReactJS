// useCallback() keeps the same function reference until its dependencies change.

//without useCallback() :

/* 
What happens?

When you click Increment:

count changes.
Parent component re-renders.
handleClick is recreated.
Child receives a new function reference.
Child re-renders even though we used React.memo().

Problem: The child re-renders unnecessarily.
*/

import React, { useState, memo } from "react";

const Child = memo(({ handleClick }) => {
  console.log("Child Rendered");

  return <button onClick={handleClick}>Click Me</button>;
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Child button clicked");
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <Child handleClick={handleClick} />
    </div>
  );
}

export default App;

// with useCallback() :

import React, { useState, useCallback, memo } from "react";

const Child = memo(({ handleClick }) => {
  console.log("Child Rendered");

  return <button onClick={handleClick}>Click Me</button>;
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <Child handleClick={handleClick} />
    </div>
  );
}

export default App;

/* 
What happens now?

When you click Increment:

count changes.
Parent re-renders.
useCallback() returns the same function reference.
Child receives the same handleClick prop.
React.memo() skips the child's re-render.

✅ This avoids unnecessary child rendering.
*/
