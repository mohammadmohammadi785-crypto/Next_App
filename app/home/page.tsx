import React from "react";

export default function page() {
  return (
    <div className="w-full h-screen flex flex-col justify-between items-center gap-2.5">
      <table className="w-9/12 h-full flex flex-col gap-2.5">
        <tr className="border border-collapse">
          <th className="border border-collapse text-center">Id</th>
          <th className="border border-collapse text-center">Name</th>
          <th className="border border-collapse text-center">LastName</th>
          <th className="border border-collapse text-center">Age</th>
        </tr>
        <tr className="border border-collapse">
          <td className="border border-collapse text-center">1</td>
          <td className="border border-collapse text-center">Mohammad</td>
          <td className="border border-collapse text-center">Mohammadi</td>
          <td className="border border-collapse text-center">17</td>
        </tr>
      </table>
    </div>
  );
}
