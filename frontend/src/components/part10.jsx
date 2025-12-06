import React, { useState, useEffect } from "react";

const Patents = ({ onChange }) => {
  const [rows, setRows] = useState([

  ]);
  const [totalMarks, setTotalMarks] = useState(0);

  useEffect(() => {
    const total = rows.reduce((sum, row) => sum + Number(row.marks || 0), 0);
    setTotalMarks(total);

    onChange({
      patents: rows,
      totalMarks: total
    });
  }, [rows, onChange]);

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = field === "marks" ? Number(value) : value;
    setRows(updatedRows);
  };

  const addRow = () => {
    setRows([...rows, { title: "", number: "", marks: 0 }]);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Patents</h2>
      
      <div className="mb-4 p-3 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">Patent Marking Scheme:</h3>
        <ul className="list-disc pl-5">
          <li>International (Filed = 50 Marks, Published = 70 Marks, awarded = 100 Marks)</li>
          <li>National (Filed = 35 Marks, Published = 50 Marks, awarded = 70 Marks)</li>
        </ul>
      </div>

      {/* Table with semantic structure */}
      <table className="w-full mb-4">
        <thead>
          <tr>
            <th className="text-left">Title of Patent</th>
            <th className="text-left">Patent Number</th>
            <th className="text-center">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>
                <input
                  type="text"
                  placeholder="Title of Patent"
                  value={row.title}
                  onChange={(e) => handleRowChange(index, "title", e.target.value)}
                  className="p-2 border rounded w-full"
                  required
                />
              </td>
              <td>
                <input
                  type="text"
                  placeholder="Patent Number"
                  value={row.number}
                  onChange={(e) => handleRowChange(index, "number", e.target.value)}
                  className="p-2 border rounded w-full"
                  required
                />
              </td>
              <td>
                <input
                  type="number"
                  placeholder="Marks"
                  value={row.marks}
                  onChange={(e) => handleRowChange(index, "marks", e.target.value)}
                  className="p-2 border rounded w-full text-center"
                  min="0"
                  required
                />
              </td>
            </tr>
          ))}
          {/* Row for Total Marks */}
          <tr>
            <td colSpan="2" className="text-right font-semibold">Total Marks:</td>
            <td className="text-center font-semibold">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2"
      >
        Add Row
      </button>
    </div>
  );
};

export default Patents;
