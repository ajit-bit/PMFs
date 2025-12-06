import { useEffect, useState } from "react";

export default function ContributionTable({ data, onDataChange }) {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (data?.contributions?.length) {
      setRows(data.contributions);
    }
  }, [data]);

  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const updatedRows = [...rows];
    updatedRows[index][name] = value;
    setRows(updatedRows);
  };

  const addRow = () => {
    const newId = rows.length ? rows[rows.length - 1].id + 1 : 1;
    setRows([...rows, { id: newId, activity: "", marks: "" }]);
  };

  const totalMarks = rows.reduce(
    (sum, row) => sum + (parseInt(row.marks) || 0),
    0
  );

  useEffect(() => {
    const hasValidData = rows.some((row) => row.activity || row.marks);
    if (hasValidData && onDataChange) {
      onDataChange({
        contributions: rows,
        totalMarks: totalMarks,
      });
    }
  }, [rows, totalMarks, onDataChange]);

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <div className="mb-4 p-2 border border-gray-400 rounded bg-gray-100">
        <h2 className="font-bold text-lg">e) Contribution to Society (Maximum 10 Points: 5 points/activity)</h2>
        <ul className="list-disc ml-6 mt-2">
          <li>Blood Donation Activity organization</li>
          <li>Yoga Classes</li>
          <li>Induction Program In charge</li>
          <li>Medical Camp/ Health Camp Organization</li>
          <li>Literacy Camp Organization</li>
          <li>Tree Plantation and garden maintenance</li>
          <li>Environmental awareness camp</li>
          <li>Swatch Bharat Mission, Unnat Bharat Abhiyan/ Unnat Maharashtra Abhiyan/
            NCC/ NSS/Mahatma Gandhi Swachhata Abhiyan/</li>
          <li>Any other Activity (Specify)</li>
        </ul>
      </div>

      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 p-2">Details of Contribution to Society</th>
            <th className="border border-gray-400 p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id}>
              <td className="border border-gray-400 p-2">
                <input
                  type="text"
                  name="activity"
                  value={row.activity}
                  onChange={(event) => handleInputChange(index, event)}
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter activity"
                />
              </td>
              <td className="border border-gray-400 p-2">
                <input
                  type="number"
                  name="marks"
                  min="0"
                  value={row.marks}
                  onChange={(event) => handleInputChange(index, event)}
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter marks"
                />
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-gray-100">
            <td className="border border-gray-400 p-2 text-right font-bold">Total Marks</td>
            <td className="border border-gray-400 p-2 font-bold">{totalMarks}</td>
          </tr>
        </tfoot>
      </table>
      <button
        onClick={addRow}
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        + Add Row
      </button>
    </div>
  );
}