import React from "react";

function App() {
  return (
    <div>
      <h1>Hello App</h1>
      <TestComponent username="Haris" age={55} />
      <TestComponent username="Ali" age={30} />
    </div>
  );
}

export default App;

function TestComponent(content) {
  console.log(content.age);
  return (
    <>
      <h1>{content.username}</h1>
      <h1>{content.age}</h1>
    </>
  );
}
