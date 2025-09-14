import React, { useEffect, useState } from "react";

function Main() {
  const [value, setValue] = useState(0);
  const [size, setSize] = useState(window.innerWidth);
  useEffect(() => {
    // document.title = `New title ${value}`;
    // console.log("useEffect logic rendered here");
    window.addEventListener("resize", () => {
      console.log("resizing window");
      setSize(window.innerWidth);
    });
  }, [size]); // dependency array
  //   console.log("component rendered here");
  //   1- if dependency array is empty, useEffect logic will render only on initial time
  //   2- if don't have any dependency array, useEffect logic will render each time when your component is being rendered
  //   3- the state added in dependency array, useEffect logic will render each time when that state is being re-rendered
  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold">useEffect Component</h1>
      <h1 className="text-2xl font-semibold">{size}</h1>
      {/* <button className="cursor-pointer" onClick={() => setValue(value + 1)}>
        Click
      </button> */}
    </div>
  );
}

export default Main;
