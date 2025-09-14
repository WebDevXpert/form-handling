import React, { useState } from "react";
import { data } from "./data";
import Card from "./Card";

function ArrayExample() {
  const [users, setUsers] = useState(data);
  function removeUser(id) {
    const newUsers = users.filter((mereUser) => mereUser.id !== id);
    setUsers(newUsers);
  }
  function fetchUsers() {
    setUsers(data);
  }
  if (users.length === 0) {
    return (
      <>
        <button onClick={fetchUsers}>Fetch Again</button>
      </>
    );
  }
  return (
    <div className="flex flex-col p-4 gap-4 bg-pink-300 w-1/2 my-4 rounded-3xl text-white mx-auto">
      <h1 className="text-2xl font-semibold text-center">
        Users : {users.length}
      </h1>
      <div className="flex flex-col gap-4">
        {users.map((mereUser) => {
          return (
            <Card {...mereUser} key={mereUser.id} randomFunc={removeUser} />
          );
        })}
      </div>
    </div>
  );
}

export default ArrayExample;
