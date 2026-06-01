import React from "react";

export default function page() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <form className="w-9/12 h-fit p-5 flex flex-col gap-2.5" action="">
        <input
          className="w-full p-2 border rounded-md"
          type="text"
          name=""
          placeholder="Enter your name"
        />
      </form>
    </div>
  );
}
