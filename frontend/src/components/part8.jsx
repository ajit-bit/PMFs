import React, { useState, useEffect } from "react";

const BookChapters = ({ onDataChange }) => {
  const [rows, setRows] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);

  const addRow = () => {
    setRows([...rows, { title: "", publisher: "", marks: "" }]);
  };

  const handleChange = (index, event) => {
    const { name, value } = event.target;
    const updatedRows = [...rows];
    updatedRows[index][name] = value;
    setRows(updatedRows);
  };

  useEffect(() => {
    const total = rows.reduce((sum, row) => {
      const marks = parseFloat(row.marks);
      return sum + (isNaN(marks) ? 0 : marks);
    }, 0);
    setTotalMarks(total);

    // ✅ Send updated bookChapters data to parent component
    onDataChange({ chapters: rows, totalMarks: total });
  }, [rows]);

  return (
    <div className="p-4 border border-gray-300 rounded-lg">
      <h2 className="text-lg font-bold mb-2">
        Book Chapters published in edited national/international publications
      </h2>
      <p className="italic text-sm mb-2">
        The Institute encourages the faculty to contribute chapters to the edited national/international journals.
      </p>
      <ul className="text-sm mb-2">
        <li>• International – 50 Marks First Author / 40 Marks Second Author / 30 Marks for other authors</li>
        <li>• National – 30 Marks First Author / 20 Marks Second Author / 15 Marks for other authors</li>
      </ul>

      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 p-2">Title of Book with No. of Pages and ISBN</th>
            <th className="border border-gray-400 p-2">Publisher Name / Country</th>
            <th className="border border-gray-400 p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="border border-gray-400 p-2">
                <input
                  type="text"
                  name="title"
                  value={row.title}
                  onChange={(e) => handleChange(index, e)}
                  className="w-full p-1 border border-gray-300 rounded"
                />
              </td>
              <td className="border border-gray-400 p-2">
                <input
                  type="text"
                  name="publisher"
                  value={row.publisher}
                  onChange={(e) => handleChange(index, e)}
                  className="w-full p-1 border border-gray-300 rounded"
                />
              </td>
              <td className="border border-gray-400 p-2">
                <input
                  type="number"
                  name="marks"
                  value={row.marks}
                  onChange={(e) => handleChange(index, e)}
                  className="w-full p-1 border border-gray-300 rounded"
                />
              </td>
            </tr>
          ))}
          <tr>
            <td className="border border-gray-400 p-2 font-semibold" colSpan="2">
              Total Marks:
            </td>
            <td className="border border-gray-400 p-2 font-semibold text-blue-600">
              {totalMarks}
            </td>
          </tr>
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="mt-2 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Add Row
      </button>
    </div>
  );
};

export default BookChapters;
