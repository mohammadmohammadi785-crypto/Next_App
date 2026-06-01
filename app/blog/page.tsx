import React from "react";

export default function page() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <form
        className="w-9/12 h-fit border rounded-md p-5 flex flex-col gap-2.5"
        action=""
      >
        <h1 className="text-center text-white">Regestration Form</h1>
        <input
          className="w-full p-2 border rounded-md"
          type="text"
          placeholder="Enter your name"
        />
        <input
          className="w-full p-2 border rounded-md"
          type="text"
          placeholder="Enter your LastName"
        />
        <input
          className="w-full p-2 border rounded-md"
          type="text"
          placeholder="Enter your Email"
        />
        <input
          className="w-full p-2 border rounded-md"
          type="number"
          placeholder="Enter your Age"
        />
      </form>
    </div>
  );
}
