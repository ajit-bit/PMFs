import React, { useState, useEffect } from "react";

const initialScores = [
  { category: "Teaching, Learning and Evaluation Related", maxScore: 150, score: 0 },
  { category: "Research and Academic Contributions", maxScore: 150, score: 0 },
  { category: "Institution Building, Extension and Professional Development", maxScore: 150, score: 0 },
  { category: "Skill enhancement and miscellaneous", maxScore: 50, score: 0 },
];

const CllgAssessed = ({ onChange = () => {} }) => {
  const [scores, setScores] = useState(initialScores);
  const [totalScore, setTotalScore] = useState(0);
  const [scaledScore, setScaledScore] = useState(0);

  useEffect(() => {
    const total = scores.reduce((sum, item) => sum + Number(item.score), 0);
    const maxTotal = scores.reduce((sum, item) => sum + item.maxScore, 0);
    const scaled = maxTotal > 0 ? ((total / maxTotal) * 10).toFixed(2) : 0;

    setTotalScore(total);
    setScaledScore(scaled);

    onChange({
      scores,
      totalScore: total,
      scaledScore: parseFloat(scaled),
    });
  }, [scores, onChange]);

  const handleScoreChange = (index, value) => {
    const newScores = [...scores];
    let newValue = Number(value);

    if (newValue < 0 || isNaN(newValue)) newValue = 0;

    newScores[index].score = newValue;
    setScores(newScores);
  };

  return (
    <div className="p-4 border rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Department Assessed Scores</h2>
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
              <td className="border px-4 py-2">{item.category}</td>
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

      <div className="mt-4">
        <p><strong>Total Score:</strong> {totalScore}</p>
        <p><strong>Scaled Score (out of 10):</strong> {scaledScore}</p>
      </div>
    </div>
  );
};

export default CllgAssessed;
