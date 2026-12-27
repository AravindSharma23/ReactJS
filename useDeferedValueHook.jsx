// useDeferredValue() is a React Hook that allows you to delay updating a less important part of the UI so more urgent updates can happen first.

/* 
Imagine you're creating a search feature.

You have:

A search input.
A list containing thousands of employees.

Whenever the user types, the list needs to update.

If rendering the list is expensive, typing may become less responsive.

useDeferredValue() helps prioritize typing over updating the results.

*/
import React, {
  useState,
  useDeferredValue,
  useMemo
} from "react";

const employees = Array.from(
  { length: 10000 },
  (_, index) => `Employee ${index + 1}`
);

function App() {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      employee.toLowerCase().includes(
        deferredSearch.toLowerCase()
      )
    );
  }, [deferredSearch]);

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search employees"
      />

      <p>Searching for: {deferredSearch}</p>

      {filteredEmployees.map((employee) => (
        <p key={employee}>{employee}</p>
      ))}
    </div>
  );
}

export default App;
