import React, { useState, useEffect } from "react";

const Copyrights = ({ onChange }) => {
  const [rows, setRows] = useState([
    
  ]);
  const [totalMarks, setTotalMarks] = useState(0);

  useEffect(() => {
    const total = rows.reduce((sum, row) => sum + Number(row.marks || 0), 0);
    setTotalMarks(total);

    onChange({
      copyrights: rows,
      totalMarks: total
    });
  }, [rows, onChange]);

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const addRow = () => {
    setRows([...rows, { title: "", number: "", marks: 0 }]);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Copyrights</h2>
      <li> Filed = 20 Marks, Registered = 50 Marks</li>
      {/* Semantic Table Structure */}
      <table className="w-full mb-4">
        <thead>
          <tr>
            <th className="text-left">Title of Work</th>
            <th className="text-left">Registration Number</th>
            <th className="text-center">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>
                <input
                  type="text"
                  placeholder="Title of Work"
                  value={row.title}
                  onChange={(e) => handleRowChange(index, "title", e.target.value)}
                  className="p-2 border rounded w-full"
                  required
                />
              </td>
              <td>
                <input
                  type="text"
                  placeholder="Registration Number"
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
          {/* Display the total marks in a row */}
          <tr>
            <td colSpan="2" className="text-right font-semibold">Total Marks</td>
            <td className="text-center font-semibold">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      {/* Add Row Button */}
      <button
        onClick={addRow}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2"
      >
        Add Row
      </button>
    </div>
  );
};

export default Copyrights;
