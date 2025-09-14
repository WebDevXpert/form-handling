// Component life-cycle -> Mounting of a component -> updating of a component -> unmounting of a component
import React, { useState } from "react";

function UseStateComponent() {
  const [text, setText] = useState("Admin"); // string
  console.log(text);
  function changeText() {
    if (text === "Admin") {
      setText("User");
    } else {
      setText("Admin");
    }
  }
  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold text-center">useState Component</h1>
      <h1 className="text-lg font-semibold">{text}</h1>
      <button
        className="bg-indigo-500 text-white py-1 px-4 rounded cursor-pointer mt-2"
        onClick={changeText}
      >
        Click
      </button>
    </div>
  );
}

export default UseStateComponent;
