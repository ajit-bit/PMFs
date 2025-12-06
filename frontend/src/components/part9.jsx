import { useState, useEffect } from "react";

const ResearchGrants = ({ onDataChange }) => {
  const [grants, setGrants] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);

  useEffect(() => {
    const newTotalMarks = getTotalMarks(grants);
    setTotalMarks(newTotalMarks);
    onDataChange({ grants, totalMarks: newTotalMarks });
  }, [grants]);

  const handleAddRow = () => {
    setGrants([...grants, { details: "", amount: "", marks: "" }]);
  };

  const handleInputChange = (index, field, value) => {
    const updatedGrants = [...grants];
    updatedGrants[index][field] = value;
    setGrants(updatedGrants);
  };

  const getTotalMarks = (data = grants) => {
    return data.reduce((total, grant) => total + (parseFloat(grant.marks) || 0), 0);
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <h1 className="text-xl font-bold mb-2">Research Grants</h1>
      
      <div className="mb-4 p-3 bg-gray-100 rounded text-sm">
        <h2 className="font-bold mb-1">Research Grants Marking Scheme:</h2>
        <ul className="list-disc pl-5">
          <li className="mb-1">Major Projects amount mobilized with grants above INR 20.0 lakhs = 50 Marks for PI, 40 Marks for Co-PI and 30 Marks for Members per project</li>
          <li className="mb-1">Major Projects amount mobilized with grants above INR 5.0 lakhs = 20 Marks for PI, 15 Marks for Co-PI and 10 Marks for Members per project</li>
          <li className="mb-1">Major Projects amount mobilized with grants with minimum of INR 3.0 lakhs up to INR 5.0 lakhs = 15 Marks for PI, 12 Marks for Co-PI and 8 Marks for Members per project</li>
          <li>Minor Projects amount mobilized with grants less than INR 3.0 lakhs = 10 Marks for PI, 08 Marks for Co-PI and 5 Marks for Members per project</li>
        </ul>
      </div>

      {/* Table Head and Body in semantic structure */}
      <table className="w-full mb-4">
        <thead>
          <tr>
            <th className="w-2/5 text-left">Details of Research Grants</th>
            <th className="w-1/4 text-center">Total Amount (INR Lakhs)</th>
            <th className="w-1/6 text-center">Marks</th>
          </tr>
        </thead>
        <tbody>
          {grants.map((grant, index) => (
            <tr key={index}>
              <td className="w-2/5">
                <input
                  type="text"
                  placeholder="Grant details"
                  value={grant.details}
                  onChange={(e) => handleInputChange(index, "details", e.target.value)}
                  className="border p-1 rounded w-full"
                />
              </td>
              <td className="w-1/4">
                <input
                  type="number"
                  placeholder="Amount (INR Lakhs)"
                  value={grant.amount}
                  onChange={(e) => handleInputChange(index, "amount", e.target.value)}
                  className="border p-1 rounded w-full"
                />
              </td>
              <td className="w-1/6 text-center">
                <input
                  type="number"
                  placeholder="Marks"
                  value={grant.marks}
                  onChange={(e) => handleInputChange(index, "marks", e.target.value)}
                  className="border p-1 rounded w-full text-center"
                />
              </td>
            </tr>
          ))}
          <tr>
            <td className="w-2/5 font-bold">Total Marks</td>
            <td className="w-1/4"></td>
            <td className="w-1/6 text-center font-bold">{totalMarks}</td>
          </tr>
        </tbody>
      </table>

      {/* Add Row Button */}
      <div className="mt-3 flex justify-between">
        <button
          onClick={handleAddRow}
          className="bg-blue-500 text-white px-4 py-2 rounded-md font-bold"
        >
          Add Row
        </button>
      </div>
    </div>
  );
};

export default ResearchGrants;
