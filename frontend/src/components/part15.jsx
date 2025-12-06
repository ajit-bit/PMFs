import React, { useState, useEffect } from "react";

const FacultyActivityMarks = ({ onDataChange }) => {
  const [rows, setRows] = useState([]);

  const addRow = () => {
    setRows([...rows, { activity: "", marks: "" }]);
  };

  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const newRows = [...rows];
    newRows[index][name] = value;
    setRows(newRows);
  };

  const totalMarks = rows.reduce((sum, row) => sum + (Number(row.marks) || 0), 0);

  useEffect(() => {
    onDataChange({ facultyActivities: rows, totalMarks });
  }, [rows, totalMarks, onDataChange]);

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <div className="mb-4 p-2 border border-gray-400 rounded bg-gray-100">
        <h2 className="font-bold text-lg">b) Various Activities/Event like Conference/ FDPs/ Workshops/Programs/ STTPs/ Seminars etc. - Organised for faculty members</h2>
        <p>• Conference Coordinator/co-cordinator/team members (Coordinator: <strong>30 Marks</strong>, Co-coordinator: <strong>25 Marks</strong>, Member: <strong>20 Marks</strong>)</p>
        <p>• FDP/STTPs/Workshops/Seminars in a role of Coordinators/Co-cordinators/Members</p>
        <p><strong>Conduction of activity (Marks are in sequence of role of Coordinator/Co-coordinator/Member):</strong></p>
        <p>i. <strong>&ge; 30 Hours</strong> (30/20/10 Marks)</p>
        <p>ii. <strong>15 - 29 Hours</strong> (25/15/7 Marks)</p>
        <p>iii. <strong>10 - 14 Hours</strong> (20/15/5 Marks)</p>
        <p>iv. <strong>&lt; 10 Hours</strong> (10/7/5 Marks)</p>
        <p className="mt-2 italic text-sm text-gray-700">
          Rationale: The aim of this section is to encourage faculty to participate in revenue generation activities like FDP and organize events which will give the institute national and international visibility.
        </p>
      </div>

      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 p-2">Details of Activity – organized for faculty members</th>
            <th className="border border-gray-400 p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="border border-gray-400 p-2">
                <input
                  type="text"
                  name="activity"
                  value={row.activity}
                  onChange={(e) => handleInputChange(index, e)}
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter activity details"
                />
              </td>
              <td className="border border-gray-400 p-2">
                <input
                  type="number"
                  name="marks"
                  value={row.marks}
                  onChange={(e) => handleInputChange(index, e)}
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter marks"
                  min="0"
                />
              </td>
            </tr>
          ))}
          <tr className="bg-gray-100">
            <td className="border border-gray-400 p-2 text-right font-bold">
              Total Marks:
            </td>
            <td className="border border-gray-400 p-2 font-bold">
              {totalMarks}
            </td>
          </tr>
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        + Add Row
      </button>
    </div>
  );
};

export default FacultyActivityMarks;