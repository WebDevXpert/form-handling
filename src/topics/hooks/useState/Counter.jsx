import React, { useState } from "react";

function Counter() {
  const [value, setValue] = useState(0); // number
  function increment() {
    if (value >= 10) {
      setValue(value + 10);
    } else {
      setValue(value + 1);
    }
  }
  function decrement() {
    if (value === 0) {
      setValue(0);
      alert("You've reached the minimum limit, so you can't decrement further");
    } else {
      setValue(value - 1);
    }
  }
  function reset() {
    setValue(0);
  }
  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold">Counter</h1>
      <h1 className="text-3xl font-bold my-2">{value}</h1>
      <div className="btns flex gap-2 justify-center">
        <button
          onClick={increment}
          className="py-1 px-3 bg-green-700  text-white cursor-pointer"
        >
          Increment
        </button>
        <button
          onClick={reset}
          className="py-1 px-3 bg-red-700  text-white cursor-pointer"
        >
          Reset
        </button>
        <button
          onClick={decrement}
          className="py-1 px-3 bg-yellow-500  text-white cursor-pointer"
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

export default Counter;
