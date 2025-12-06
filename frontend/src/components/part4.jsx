import React, { useState, useEffect } from 'react';

const activityFields = [
  { label: "Total number of question papers set for exam" },
  { label: "Names of courses for which moderation activity done" },
  { label: "Number of days supervision of exams/flying squad duty done" },
  { label: "Sr. Supervisor/ Chief Conductor duty done in any semester (YES/NO)" },
  { label: "Names of the courses for IA assessment done" },
  { label: "Names of the courses for ISE assessment done" },
  { label: "Names of the courses for which ESE Theory assessment is done" },
  { label: "Names of the courses for which Tutorial/Term Work/LABCA assessment done" },
  { label: "Names of the courses for which Oral and/or Practical Examination is conducted" },
  { label: "No. of PhD students under guidance" },
  { label: "Post-graduation students under guidance for: No. of Dissertation/Masters' Thesis" },
  { label: "Post-graduation students under guidance for: No. of Special Topic Seminar" },
  { label: "Post-graduation students under guidance for: No. of Internship" },
  { label: "Post-graduation students under guidance for: No. of Mini-projects" },
  { label: "Under-graduation under guidance for: No. of LY Projects" },
  { label: "Under-graduation under guidance for: No. of mini projects" },
  { label: "Under-graduation under guidance for: No. of Semester Long Internship" },
];

const ExaminationAssessmentTable = ({ data = { rows: [], total: 0 }, onDataChange }) => {
  const [rows, setRows] = useState(() =>
    data.rows && data.rows.length > 0
      ? data.rows
      : activityFields.map(field => ({ label: field.label, detail: '', marks: 0 }))
  );

  const totalMarks = rows.reduce((sum, row) => sum + (Number(row.marks) || 0), 0);

  useEffect(() => {
    if (onDataChange) {
      onDataChange({
        rows: rows,
        total: totalMarks
      });
    }
  }, [rows, totalMarks, onDataChange]);
  
  const handleChange = (index, key, value) => {
    const updatedRows = [...rows];
    updatedRows[index][key] =
      key === 'marks' ? Math.max(0, Number(value) || 0) : value; // Removed upper limit of 100
    setRows(updatedRows);
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Examination, Assessment and Supervision Table</h2>
      
      <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded text-sm">
        <p className="font-medium mb-2">d) Examination, Assessment and Supervision related work includes activities like:</p>
        <ul className="list-disc ml-5 space-y-1">
          <li>Question paper setting and moderation (05 marks each, Max. 20 Marks per AY)</li>
          <li>Flying squad member, invigilation/supervision (5 marks per day, Max 10 Marks per AY)</li>
          <li>Sr. Supervisor/ Chief Conductor (Max. 15 Marks per AY)</li>
          <li>CA evaluation (IA evaluation done for one or more courses 10 marks, ISE evaluation done for one or more courses 10 marks) (Max 20 Marks per AY)</li>
          <li>ESE Theory evaluation for one or more course (Max 10 Marks per AY)</li>
          <li>Practical Examination:
            <ul className="list-disc ml-5">
              <li>Evaluation of Journal/Term Work/ LABCA (Max. 10 marks per AY)</li>
              <li>Evaluation/Assessment/Conduction of Oral and/or Practical Examination (Max. 10 marks per AY)</li>
            </ul>
          </li>
          <li>Research Supervision:
            <ul className="list-disc ml-5">
              <li>Ph.D. guidance (15 marks per scholar per AY)</li>
              <li>Post graduate dissertation/Masters' Thesis/Special Topic Seminar/ Internship/ Mini-projects (05 marks to be given per report) (Max 20 Marks per AY)</li>
              <li>Under Graduate LY Projects/mini projects/Semester Long Internship/In-House Internship guided/mentored (05 marks per group) (Max 20 Marks per AY)</li>
            </ul>
          </li>
        </ul>
        <p className="mt-2 italic">Rationale: To enable timely declaration of results it is essential that the exam papers are evaluated on time. The exam dept. will maintain a list of all the frequent defaulters in sending the answer sheets/marks on time. The appraisal process can use this date to decide the total points awarded for this section. The HOD/ACP can deduct marks for perpetual defaulters.</p>
      </div>
      
      <table className="w-full border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-2 py-1">Activity</th>
            <th className="border border-gray-300 px-2 py-1">Details</th>
            <th className="border border-gray-300 px-2 py-1">Marks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              <td className="border border-gray-300 px-2 py-1">{row.label}</td>
              <td className="border border-gray-300 px-2 py-1">
                <input
                  type="text"
                  value={row.detail}
                  onChange={(e) => handleChange(idx, 'detail', e.target.value)}
                  className="w-full border px-1 py-0.5"
                />
              </td>
              <td className="border border-gray-300 px-2 py-1">
                <input
                  type="number"
                  value={row.marks}
                  min="0"
                  onChange={(e) => handleChange(idx, 'marks', e.target.value)}
                  className="w-20 border px-1 py-0.5"
                />
              </td>
            </tr>
          ))}
          <tr className="font-semibold bg-gray-100">
            <td className="border border-gray-300 px-2 py-1 text-right" colSpan="2">Total Marks</td>
            <td className="border border-gray-300 px-2 py-1">{totalMarks}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ExaminationAssessmentTable;
