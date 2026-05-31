"use client";
import React from "react";

export default function page() {
  return (
    <div className="w-full h-screen flex flex-col justify-between items-center gap-2.5">
      <table className="w-9/12 h-20">
        <tr>
          <th className="border text-center">Id</th>
          <th className="border text-center">Name</th>
          <th className="border text-center">LastName</th>
          <th className="border text-center">Age</th>
        </tr>
        <tr>
          <td className="border text-center">1</td>
          <td className="border text-center">Mohammad</td>
          <td className="border text-center">Mohammadi</td>
          <td className="border text-center">17</td>
        </tr>
      </table>
    </div>
  );
}
