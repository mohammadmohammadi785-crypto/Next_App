"use client";
import React from "react";

export default function page() {
  return (
    <div className="w-full h-screen flex flex-col justify-between items-center gap-2.5">
      <table className="w-9/12 m-2">
        <tr>
          <th className="border h-12 text-center">Id</th>
          <th className="border h-12 text-center">Name</th>
          <th className="border h-12 text-center">LastName</th>
          <th className="border h-12 text-center">Age</th>
        </tr>
        <tr>
          <td className="border h-12 text-center">1</td>
          <td className="border h-12 text-center">Mohammad</td>
          <td className="border h-12 text-center">Mohammadi</td>
          <td className="border h-12 text-center">17</td>
        </tr>
        <tr>
          <td className="border h-12 text-center">2</td>
          <td className="border h-12 text-center">Ali</td>
          <td className="border h-12 text-center">Mohammadi</td>
          <td className="border h-12 text-center">19</td>
        </tr>
        <tr>
          <td className="border h-12 text-center">3</td>
          <td className="border h-12 text-center">Murtaza</td>
          <td className="border h-12 text-center">Mohammadi</td>
          <td className="border h-12 text-center">15</td>
        </tr>
        <tr>
          <td className="border h-12 text-center">4</td>
          <td className="border h-12 text-center">Mustafa</td>
          <td className="border h-12 text-center">Mohammadi</td>
          <td className="border h-12 text-center">13</td>
        </tr>
      </table>
    </div>
  );
}
