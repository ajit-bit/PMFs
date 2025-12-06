import React, { useState, useEffect } from "react";

const SkillEnhancementTable = ({ onDataChange }) => {
  const [rows, setRows] = useState([{ details: "", marks: "" }]);
  const [totalMarks, setTotalMarks] = useState(0);

  const addRow = () => {
    setRows([...rows, { details: "", marks: "" }]);
  };

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  useEffect(() => {
    const total = rows.reduce((sum, row) => sum + (parseInt(row.marks) || 0), 0);
    setTotalMarks(total);

    if (onDataChange) {
      const filteredRows = rows.filter(row => row.details.trim() !== "" && row.marks !== "");
      onDataChange({
        activities: filteredRows,
        totalMarks: total,
      });
    }
  }, [rows, onDataChange]);

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <div className="mb-4 p-2 border border-gray-400 rounded bg-gray-100">
        <h2 className="font-bold text-lg">4. Skill Enhancement And Miscellaneous</h2>

        <div className="mt-2">
          <p className="font-bold">a) Training/FDP</p>
          <ul className="list-disc ml-6">
            <li>Successful completion of MOOCs/ Online Courses/SWAYAM/Coursera: 3 credits (45 hours or 12 weeks): 50 marks</li>
            <li>Successful completion of MOOCs/ Online Courses/SWAYAM/Coursera: 2 credits (30 hours or 8weeks): 30 marks</li>
            <li>Successful completion of MOOCs/ Online Courses/SWAYAM/Coursera: 1 credits (15 hours or 4weeks): 15 marks</li>
            <li>Human Resource Development Center Orientation/Refresher Course/FDP/ STTP/Workshop/Refresher Course etc.
              <ul className="list-disc ml-6">
                <li>2 weeks – Completed: 30 marks</li>
                <li>1 weeks – Completed: 15 marks</li>
                <li>1 week/less than one week – Completed: 03 marks/day</li>
              </ul>
            </li>
          </ul>
          <p className="mt-2 text-sm">
            The college should make sure that faculty chooses wisely which training program to attend. The College should support the faculty by sponsoring the FDP.
          </p>
          <p className="text-sm">
            Faculty are free to do National training/skill building programs annually. Faculty to be encouraged to go for international training program once in 2 years. The distribution of marks for international FDP can be the same as above.
          </p>
          <p className="text-sm font-italic">
            The point is important while reviewing a candidate for promotion. Those who have not done any skill enhancement will not be considered for promotion.
          </p>
        </div>

        <div className="mt-3">
          <p className="font-bold">b) Any Other Achievement/Contribution/Post Doc or any professional qualification from certified body - worth to mention but Not Covered: 20 marks</p>
        </div>

        <div className="mt-3">
          <p className="font-bold">c) Awards and distinction from reputed organizations (20 Marks)</p>
        </div>

        <div className="mt-3">
          <p className="font-bold">d) Consultancy Projects</p>
          <ul className="list-disc ml-6">
            <li>In progress = 10 per project</li>
            <li>Completed = 20 per project</li>
          </ul>
        </div>
      </div>

      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 p-2">
              Details of Skill Enhancement And Miscellaneous Activities
            </th>
            <th className="border border-gray-400 p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="border border-gray-400 p-2">
                <input
                  type="text"
                  value={row.details}
                  onChange={(e) =>
                    handleChange(index, "details", e.target.value)
                  }
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter activity details"
                />
              </td>
              <td className="border border-gray-400 p-2">
                <input
                  type="number"
                  value={row.marks}
                  onChange={(e) =>
                    handleChange(index, "marks", e.target.value)
                  }
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter marks"
                  min="0"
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
};

export default SkillEnhancementTable;
