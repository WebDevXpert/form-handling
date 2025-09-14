import React from "react";

function Card({ id, username, email, avatar, randomFunc }) {
  return (
    <div className="user flex justify-between items-center gap-2">
      <div className="flex items-center gap-2">
        <img src={avatar} alt="" className="w-20 h-20 rounded-full" />
        <div className="user-info">
          <h1>{username}</h1>
          <h1>{email}</h1>
        </div>
      </div>
      <button
        onClick={() => randomFunc(id)}
        className="bg-red-600 py-1 px-2 rounded cursor-pointer"
      >
        Remove
      </button>
    </div>
  );
}

export default Card;
