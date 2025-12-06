import React, { useState, useEffect } from "react";

export default function JournalMarksTable({ onDataChange }) {
  const [entries, setEntries] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);

  // Update total marks whenever `entries` change
  useEffect(() => {
    const updatedTotalMarks = entries.reduce((acc, entry) => acc + (Number(entry.marks) || 0), 0);
    setTotalMarks(updatedTotalMarks);
  }, [entries]);

  // Send data to parent AFTER state update
  useEffect(() => {
    if (onDataChange) {
      onDataChange({ entries, totalMarks });
    }
  }, [entries, totalMarks, onDataChange]);

  // Handle input change properly
  const handleChange = (index, field, value) => {
    setEntries((prevEntries) => {
      const newEntries = [...prevEntries];
      newEntries[index][field] = value;
      return newEntries;
    });
  };

  // Add a new row correctly
  const addRow = () => {
    setEntries((prevEntries) => [...prevEntries, { title: "", description: "", marks: "" }]);
  };

  return (
    <div className="p-6 border rounded-lg shadow-lg">
      <h1 className="text-xl font-bold mb-4">
        2)- Research and Academic Contributions (Total: 150 Marks)
      </h1>
      <p className="mb-4">
        The aim of this category is to encourage research and continuous knowledge creation...
      </p>

      <table className="w-full border border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Title (IEEE referencing style)</th>
            <th className="border p-2">Description (Scopus/Web of Science info)</th>
            <th className="border p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={index}>
              <td className="border p-2">
                <input
                  value={entry.title}
                  onChange={(e) => handleChange(index, "title", e.target.value)}
                  placeholder="Enter journal title"
                  className="w-full p-2 border rounded"
                />
              </td>
              <td className="border p-2">
                <input
                  value={entry.description}
                  onChange={(e) => handleChange(index, "description", e.target.value)}
                  placeholder="Enter journal description"
                  className="w-full p-2 border rounded"
                />
              </td>
              <td className="border p-2">
                <input
                  type="number"
                  value={entry.marks}
                  onChange={(e) => handleChange(index, "marks", e.target.value)}
                  placeholder="Marks"
                  className="w-full p-2 border rounded"
                />
              </td>
            </tr>
          ))}
          <tr className="bg-gray-100 font-semibold">
            <td className="border p-2 text-right" colSpan="2">Total Marks</td>
            <td className="border p-2">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      <button className="mt-4 bg-blue-500 text-white p-2 rounded" onClick={addRow}>
        Add Row
      </button>
    </div>
  );
}
