import React, { useState, useEffect } from "react";

const InteractionWithOutsideWorld = ({ onDataChange }) => {
  const [interactions, setInteractions] = useState([]);

  // Calculate actual total marks
  const getTotalMarks = () => {
    return interactions.reduce((sum, row) => sum + (parseInt(row.marks) || 0), 0);
  };

  // Notify parent on every change (actual totalMarks)
  useEffect(() => {
    const totalMarks = getTotalMarks(); // no capping
    onDataChange({ interactions, totalMarks });
  }, [interactions, onDataChange]);

  // Add a new row
  const addRow = () => {
    setInteractions([...interactions, { details: "", marks: "" }]);
  };

  // Handle input updates
  const handleInputChange = (index, field, value) => {
    const updatedInteractions = [...interactions];
    updatedInteractions[index][field] = value;
    setInteractions(updatedInteractions);
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <div className="mb-4 p-2 border border-gray-400 rounded bg-gray-100">
        <h2 className="font-bold text-lg">c) Interaction with Outside World</h2>
        <p>Invited Talks / Extension and dissemination activities (public lectures, talks,
        seminars, popular writings,.) Conference Paper Reviewer / Invited as Judge / Invited
        as Expert / Auditor/ Session Chair / BOS member/FOET/AAB/AC etc. and Recognition
        or Awards or Prizes Won – from other than SVU (05 per interaction)</p>
        <p className="font-bold mt-2">Editorship + Member (Editorial Board) + Journal Reviewer</p>
        <ul className="list-disc ml-6">
          <li>Editor/Editor-in-Chief of Scopus/WOS/SCI/ESCI/UGC care List Journals (<strong>30 Marks</strong>)</li>
          <li>Editor/Editor-in-Chief of other Journals (<strong>20 Marks</strong>)</li>
          <li>Associate Editor-in-Chief of Scopus/WOS Journal/ SCI/ESCI/UGC care List Journals (<strong>20 Marks</strong>)</li>
          <li>Associate Editor-in-Chief of other Journals (<strong>10 Marks</strong>)</li>
          <li>Editor of a book (International <strong>30 Marks</strong>, National <strong>15 Marks</strong>)</li>
          <li>Editorial Team of Conference Compendium = <strong>20</strong></li>
          <li>Reviewer for Journal Article of Scopus/WOS/SCI/ESCI/UGC care List Journals (<strong>20 Marks</strong>)</li>
          <li>Reviewer for Journal Article of other Journals (<strong>10 Marks</strong>)</li>
          <li>Reviewer of Conference Compendium = <strong>10</strong></li>
        </ul>

        <p className="font-bold mt-3">Any national/international teaching/interaction</p>
        <table className="w-full border-collapse border border-gray-400 mt-2">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-400 p-2">Duration</th>
              <th className="border border-gray-400 p-2">International University (Marks)</th>
              <th className="border border-gray-400 p-2">National University/ Corporate Houses (Marks)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-400 p-2">≥30 Hours</td>
              <td className="border border-gray-400 p-2 text-center">30</td>
              <td className="border border-gray-400 p-2 text-center">20</td>
            </tr>
            <tr>
              <td className="border border-gray-400 p-2">15-29 Hours</td>
              <td className="border border-gray-400 p-2 text-center">25</td>
              <td className="border border-gray-400 p-2 text-center">15</td>
            </tr>
            <tr>
              <td className="border border-gray-400 p-2">10-14 Hours</td>
              <td className="border border-gray-400 p-2 text-center">20</td>
              <td className="border border-gray-400 p-2 text-center">10</td>
            </tr>
            <tr>
              <td className="border border-gray-400 p-2">≤10 Hours</td>
              <td className="border border-gray-400 p-2 text-center">15</td>
              <td className="border border-gray-400 p-2 text-center">5</td>
            </tr>
          </tbody>
        </table>
        
        <p className="mt-2 italic text-sm text-gray-700">
          Rationale: To motivate faculty in becoming the Brand Ambassadors of the institute. They need to
          actively network for getting external visibility
        </p>
      </div>

      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 p-2">
              Details of Interaction (with duration, if appropriate)
            </th>
            <th className="border border-gray-400 p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {interactions.map((row, index) => (
            <tr key={index}>
              <td className="border border-gray-400 p-2">
                <input
                  type="text"
                  value={row.details}
                  onChange={(e) => handleInputChange(index, "details", e.target.value)}
                  className="w-full p-1 border border-gray-300 rounded"
                  placeholder="Enter interaction details"
                />
              </td>
              <td className="border border-gray-400 p-2">
                <input
                  type="number"
                  value={row.marks}
                  onChange={(e) => handleInputChange(index, "marks", e.target.value)}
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
              {getTotalMarks()}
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

export default InteractionWithOutsideWorld;