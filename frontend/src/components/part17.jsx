import { useState, useEffect } from "react";

export default function AdminSupportTable({ onDataChange }) {
  const [rows, setRows] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);

  useEffect(() => {
    const total = rows.reduce((sum, row) => sum + Number(row.marks || 0), 0);
    setTotalMarks(total); // No capping

    if (onDataChange) {
      onDataChange({ contributions: rows, totalMarks: total }); // Send actual total
    }
  }, [rows, onDataChange]);

  const addRow = () => {
    setRows([...rows, { detail: "", marks: 0 }]);
  };

  const handleChange = (index, field, value) => {
    const updatedRows = [...rows];

    if (field === "marks") {
      let inputMarks = Number(value);
      if (isNaN(inputMarks)) inputMarks = 0;
      inputMarks = Math.max(0, inputMarks);

      updatedRows[index].marks = inputMarks;
    } else {
      updatedRows[index][field] = value;
    }

    setRows(updatedRows);
  };

  return (
    <div className="p-4 w-full max-w-3xl mx-auto">
      <h2 className="text-lg font-bold mb-2">
        d) Administrative Support / Contribution to the College and University
      </h2>
      <ul className="list-disc pl-5 mb-4 text-sm text-gray-700">
        <li>HOD/ADean/IQAC Coordinator - <b>40 Marks</b></li>
        <li>BOS Chairperson - <b>30 Marks</b></li>
        <li>Associate HOD/JADeans - <b>20 Marks</b></li>
        <li>University Statutory Committee (Convener/Coordinator - 20 Marks; Member - 10 Marks)</li>
        <li>College Statutory Committee (Convener/Coordinator - 15 Marks; Member - 7 Marks)</li>
        <li>Department Exam/Time Table/PG or PnD Coordinator/Open Elective/Honour or Minor Coordinator - <b>15 Marks</b></li>
        <li>Other University/College Committee (Convener/Coordinator - 10 Marks; Member - 5 Marks)</li>
      </ul>

      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Details of Administrative Support / Contribution</th>
            <th className="border px-4 py-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">
                <input
                  type="text"
                  value={row.detail}
                  onChange={(e) => handleChange(index, "detail", e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="Enter detail"
                />
              </td>
              <td className="border px-4 py-2">
                <input
                  type="number"
                  value={row.marks}
                  onChange={(e) => handleChange(index, "marks", e.target.value)}
                  min="0"
                  className="w-full p-2 border rounded"
                />
              </td>
            </tr>
          ))}
          <tr className="bg-gray-100 font-semibold">
            <td className="border px-4 py-2 text-right">Total Marks</td>
            <td className="border px-4 py-2">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Add Row
      </button>
    </div>
  );
}
