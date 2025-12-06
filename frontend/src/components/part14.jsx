import React, { useState, useEffect } from 'react';

export default function StudentActivities({ onDataChange }) {
  const [rows, setRows] = useState([]); // Start with 0 rows

  const addRow = () => {
    setRows((prev) => [...prev, { details: '', marks: 0 }]);
  };

  const handleChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = field === "marks" ? Number(value) : value;
    setRows(updatedRows);
  };

  const totalMarks = rows.reduce((sum, row) => sum + Number(row.marks), 0);

  useEffect(() => {
    onDataChange({ activities: rows, totalMarks }); // Send actual total to backend
  }, [rows, totalMarks, onDataChange]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">3-a) Institution Building and Professional Development Activities</h2>
      <p className="mb-2">a. Various Activities/Event/Programs etc. - Organized for Students</p>
      <p className="mb-2">
        Co-curricular activities (field work, study visit, student seminar, events,
        workshops, career counseling, support for organization Prakalp and for
        technical activities of student bodies) (10 Marks per activity for coordinators,
        07 for co-coordinators, 05 for Members)
      </p>
      <p className="mb-4">
        Extra-curricular activities (support for cultural, sports activities etc. like
        Skream, Symphony, etc) (10 Marks per activity for coordinators, 07 for co-
        coordinators , 05 for Members)
      </p>

      <p>Rationale: The aim of this section is to encourage faculty in organizing activities for the
      students</p>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 p-2">Details of Activity - Organized for Students</th>
            <th className="border border-gray-300 p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr key={index}>
                <td className="border border-gray-300 p-2">
                  <input
                    type="text"
                    value={row.details}
                    onChange={(e) => handleChange(index, 'details', e.target.value)}
                    className="w-full p-1 border border-gray-300"
                    placeholder="Enter activity details"
                  />
                </td>
                <td className="border border-gray-300 p-2">
                  <input
                    type="number"
                    value={row.marks}
                    onChange={(e) => handleChange(index, 'marks', e.target.value)}
                    className="w-full p-1 border border-gray-300"
                    min="0"
                    max="10"
                  />
                </td>
              </tr>
            ))
          )}
          <tr>
            <td className="border border-gray-300 p-2 font-bold">Total Marks</td>
            <td className="border border-gray-300 p-2 font-bold">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={addRow}
      >
        Add Row
      </button>
    </div>
  );
}
