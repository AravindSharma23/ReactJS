
// useTransition() is a React Hook that allows you to mark certain state updates as non-urgent, so React can prioritize more important updates.

/*

Real-world example

Imagine you're building a dashboard with two tabs:

Overview: Displays basic information.
Reports: Displays a large amount of data.

When users switch tabs, rendering the Reports page might take longer.

We can use useTransition() to keep the interface responsive during the update.

*/

// EG 1 
import React, { useState, useTransition } from "react";

function App() {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  const [isPending, startTransition] = useTransition();

  const names = Array.from(
    { length: 10000 },
    (_, i) => `User ${i + 1}`
  );

  function handleChange(e) {
    const value = e.target.value;

    // High priority: Update input immediately
    setInput(value);

    // Low priority: Update search results
    startTransition(() => {
      setSearch(value);
    });
  }

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        value={input}
        onChange={handleChange}
        placeholder="Search users..."
      />

      {isPending && <p>Updating results...</p>}

      {filteredNames.map((name, index) => (
        <p key={index}>{name}</p>
      ))}
    </div>
  );
}

export default App;

// EG2 :
import React, { useState, useTransition } from "react";

function App() {
  const [tab, setTab] = useState("home");

  const [isPending, startTransition] = useTransition();

  const changeTab = (selectedTab) => {
    startTransition(() => {
      setTab(selectedTab);
    });
  };

  return (
    <div>
      <button onClick={() => changeTab("home")}>
        Home
      </button>

      <button onClick={() => changeTab("reports")}>
        Reports
      </button>

      {isPending && <p>Loading...</p>}

      {tab === "home" ? (
        <h2>Home Page</h2>
      ) : (
        <Reports />
      )}
    </div>
  );
}

function Reports() {
  return (
    <div>
      {Array.from({ length: 5000 }, (_, index) => (
        <p key={index}>Report {index + 1}</p>
      ))}
    </div>
  );
}

export default App;
