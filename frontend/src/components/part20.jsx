import React, { useState, useEffect } from "react";

const PMSTable = ({ onChange, sectionTotals }) => {
  const initialScores = [
    { category: "teaching", displayName: "Teaching, Learning and Evaluation Related", maxScore: 150, score: 0 },
    { category: "research", displayName: "Research and Academic Contributions", maxScore: 150, score: 0 },
    { category: "institution", displayName: "Institution Building, Extension and Professional Development", maxScore: 150, score: 0 },
    { category: "skill", displayName: "Skill Enhancement and Miscellaneous", maxScore: 50, score: 0 },
  ];

  const [scores, setScores] = useState(initialScores);
  const [totalScore, setTotalScore] = useState(0);
  const [scaledScore, setScaledScore] = useState(0);

  // Update scores automatically from sectionTotals
  useEffect(() => {
    if (sectionTotals) {
      const updatedScores = [...scores];
      
      // Map section totals to corresponding scores
      updatedScores[0].score = sectionTotals.section2Total || 0; // Teaching
      updatedScores[1].score = sectionTotals.section3Total || 0; // Research
      updatedScores[2].score = sectionTotals.section4Total || 0; // Institution
      updatedScores[3].score = sectionTotals.section5Total || 0; // Skill Enhancement
      
      setScores(updatedScores);
    }
  }, [sectionTotals]);

  // Calculate total and scaled scores whenever scores change
  useEffect(() => {
    const total = scores.reduce((sum, item) => sum + Number(item.score), 0);
    const maxTotal = scores.reduce((sum, item) => sum + item.maxScore, 0);
    const scaled = maxTotal > 0 ? ((total / maxTotal) * 10).toFixed(2) : 0;

    setTotalScore(total);
    setScaledScore(scaled);

    // Pass data back to parent component
    onChange({
      scores,
      totalScore: total,
      scaledScore: parseFloat(scaled),
    });
  }, [scores, onChange]);

  // Allow manual adjustments if needed
  const handleScoreChange = (index, value) => {
    const newScores = [...scores];
    let newValue = Number(value);
    if (newValue < 0) newValue = 0; // Prevent negative values
    newScores[index].score = newValue;
    setScores(newScores);
  };

  return (
    <div className="p-4 border rounded-lg shadow my-6">
      <h2 className="text-xl font-semibold mb-4">Self Assessed Scores</h2>
      <div className="text-sm text-gray-600 mb-4">
        <em>Scores are automatically calculated from your entries in previous sections</em>
      </div>
      <table className="w-full border mb-4 text-left">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">Max Score</th>
            <th className="border px-4 py-2">Your Score</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((item, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{item.displayName}</td>
              <td className="border px-4 py-2">{item.maxScore}</td>
              <td className="border px-4 py-2">
                <input
                  type="number"
                  className="border rounded px-2 py-1 w-full"
                  min="0"
                  value={item.score}
                  onChange={(e) => handleScoreChange(index, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 bg-blue-50 p-4 rounded-md">
        <p className="font-bold text-lg">Total Score: <span className="text-blue-700">{totalScore}</span></p>
        <p className="font-bold text-lg">Scaled Score (out of 10): <span className="text-blue-700">{scaledScore}</span></p>
      </div>
    </div>
  );
};

export default PMSTable;