import React, { useState, useEffect } from "react";

export default function BookPublicationTable({ onDataChange }) {
  const [books, setBooks] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);

  // Update total marks when books change
  useEffect(() => {
    const updatedTotalMarks = books.reduce(
      (acc, book) => acc + (Number(book.marks) || 0),
      0
    );
    setTotalMarks(updatedTotalMarks);

    // Send updated data to parent component
    if (onDataChange) {
      onDataChange({ books, totalMarks: updatedTotalMarks });
    }
  }, [books, onDataChange]);

  // Handle input change
  const handleChange = (index, field, value) => {
    const newBooks = [...books];
    newBooks[index][field] = value;
    setBooks(newBooks);
  };

  // Add a new row
  const addRow = () => {
    setBooks([...books, { details: "", publisherType: "", marks: "" }]);
  };

  return (
    <div className="p-6 border rounded-lg shadow-lg">
      <h1 className="text-xl font-bold mb-4">c) Text Books</h1>
      <div className="mb-4">
        <p className="mb-2">
          To get the marks, a faculty is expected to publish a text book/reference
          book that is relevant to the course. All other factors such as publisher
          (national/ international), ISBN details and citation will also determine the
          award of marks to the faculty.
        </p>
        <ul className="list-disc ml-5 mt-2">
          <li><strong>International Publisher</strong> - 150 Marks</li>
          <li><strong>National Publisher</strong> – 100 Marks</li>
        </ul>
      </div>

      <table className="w-full border border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Book Publication Details (Title, Publisher, Year)</th>
            <th className="border p-2">National/International</th>
            <th className="border p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index}>
              <td className="border p-2">
                <input
                  value={book.details}
                  onChange={(e) => handleChange(index, "details", e.target.value)}
                  placeholder="Enter book details"
                  className="w-full p-2 border rounded"
                />
              </td>
              <td className="border p-2">
                <input
                  value={book.publisherType}
                  onChange={(e) => handleChange(index, "publisherType", e.target.value)}
                  placeholder="National/International"
                  className="w-full p-2 border rounded"
                />
              </td>
              <td className="border p-2">
                <input
                  type="number"
                  value={book.marks}
                  onChange={(e) => handleChange(index, "marks", e.target.value)}
                  placeholder="Marks"
                  className="w-full p-2 border rounded"
                />
              </td>
            </tr>
          ))}
          
          {/* Row for total marks */}
          <tr className="bg-gray-100">
            <td className="border p-2 font-bold" colSpan="2">
              Total Marks
            </td>
            <td className="border p-2 font-bold">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      <button className="mt-4 bg-blue-500 text-white p-2 rounded" onClick={addRow}>
        Add Row
      </button>
    </div>
  );
}
