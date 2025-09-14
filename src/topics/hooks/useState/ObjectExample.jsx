import React, { useState } from "react";

// 1- preserver a value
// 2- re-rendering of a component

function ObjectExample() {
  const [user, setUser] = useState({
    myname: "Admin",
    age: 35,
    message: "Hey User",
  });
  function changeText() {
    setUser({ ...user, message: "Hey Admin" });
  }
  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold">Object Example</h1>
      <h1 className="text-2xl font-semibold">{user.myname}</h1>
      <h1 className="text-2xl font-semibold">{user.age}</h1>
      <h1 className="text-2xl font-semibold">{user.message}</h1>
      <button
        onClick={changeText}
        className="bg-amber-700 py-2 px-4 text-white rounded mt-4 cursor-pointer"
      >
        Change Text
      </button>
    </div>
  );
}

export default ObjectExample;
