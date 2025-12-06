import React, { useEffect, useState } from "react";

const InnovationTable = ({ rows, totalMarks, handleInnovationChange }) => {
  const [localRows, setLocalRows] = useState(rows);

  // Sync changes with the parent component
  useEffect(() => {
    handleInnovationChange(localRows, calculateTotalMarks(localRows));
  }, [localRows]);

  // Function to add a new row
  const addRow = () => {
    setLocalRows([...localRows, { courseName: "", innovation: "", marks: "" }]);
  };

  // Function to handle input changes
  const handleChange = (index, field, value) => {
    const newRows = [...localRows];
    newRows[index][field] = value;
    setLocalRows(newRows);
  };

  // Calculate total marks without any scaling
  const calculateTotalMarks = (rows) => {
    return rows.reduce((sum, row) => sum + (parseFloat(row.marks) || 0), 0);
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Innovation in Teaching and Learning</h2>
      <div className="mb-4">
        <p className="mb-2">Rationale: This section is aimed at encouraging the faculty to use a variety of appropriate
        pedagogical tools for enhancing the teaching-learning experience</p>
        <ul className="list-disc pl-6">
          <li>New course developed (10 marks)</li>
          <li>Course upgraded and refined with new topics added based on feedback from
          students (06 marks)</li>
          <li>New pedagogy used (06 marks per activity)
            <ul className="list-circle pl-6">
              <li>Outbound activity/guest lecture in class</li>
              <li>Teaching innovation including, use of innovative methodologies for
              teaching of a course/topic or use of innovative Internal assessment tools</li>
            </ul>
          </li>
          <li>Preparation of new teaching-learning material including translation, bridge
          material, study material, study-pack or similar additional resource for students (06
          marks)</li>
        </ul>
      </div>
      <table className="border-collapse border border-gray-300 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name of Course</th>
            <th className="border p-2">Innovation Carried Out and Its Impact</th>
            <th className="border p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {localRows.map((row, index) => (
            <tr key={index}>
              <td className="border p-2">
                <input
                  type="text"
                  value={row.courseName}
                  onChange={(e) => handleChange(index, "courseName", e.target.value)}
                  className="w-full border p-1"
                />
              </td>
              <td className="border p-2">
                <input
                  type="text"
                  value={row.innovation}
                  onChange={(e) => handleChange(index, "innovation", e.target.value)}
                  className="w-full border p-1"
                />
              </td>
              <td className="border p-2">
                <input
                  type="number"
                  value={row.marks}
                  onChange={(e) => handleChange(index, "marks", e.target.value)}
                  className="w-full border p-1"
                />
              </td>
            </tr>
          ))}
          <tr className="bg-gray-100 font-semibold">
            <td className="border p-2 text-right" colSpan="2">Total Marks</td>
            <td className="border p-2">{totalMarks.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <button onClick={addRow} className="mt-2 bg-blue-500 text-white px-4 py-2 rounded">
        Add Row
      </button>
    </div>
  );
};

export default InnovationTable;
