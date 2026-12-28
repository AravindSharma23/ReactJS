// React.memo() is a higher-order component that helps prevent unnecessary re-renders when a component's props haven't changed.

//Without React.memo()
import React, { useState } from "react";

function Child({ name }) {
  console.log("Child Rendered");

  return <h2>Hello {name}</h2>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <Child name="Aravind" />
    </div>
  );
}

export default App;

// With React.memo()

import React, { useState } from "react";

const Child = React.memo(function Child({ name }) {
  console.log("Child Rendered");

  return <h2>Hello {name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <Child name="Aravind" />
    </div>
  );
}

export default App;
