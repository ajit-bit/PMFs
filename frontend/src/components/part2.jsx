import React, { useState, useEffect } from 'react';
import "../styles/style2.css";

const TeachingEvaluation = ({ rows, handleTeachingChange }) => {
    const [localRows, setLocalRows] = useState(rows || []);
    const [engagedMarks, setEngagedMarks] = useState(0);
    const [feedbackMarks, setFeedbackMarks] = useState(0);
    const [totalMarks, setTotalMarks] = useState(0);

    useEffect(() => {
        setLocalRows(rows);
    }, [rows]);

    const addRow = () => {
        const newRows = [...localRows, { course: '', assigned: '', engaged: '', feedback: '' }];
        setLocalRows(newRows);
    };

    const handleInputChange = (index, field, value) => {
        const updatedRows = [...localRows];
        if (field === 'feedback') {
            value = Math.min(10, parseFloat(value)); // Limit feedback to a maximum of 10
        }
        updatedRows[index][field] = value;
        setLocalRows(updatedRows);
    };

    useEffect(() => {
        let sumEngagementPercentage = 0;
        let engagementCount = 0;
        let sumFeedback = 0;
        let feedbackCount = 0;

        localRows.forEach(row => {
            const assigned = parseFloat(row.assigned) || 0;
            const engaged = parseFloat(row.engaged) || 0;
            const feedback = parseFloat(row.feedback) || 0;

            if (assigned > 0) {
                sumEngagementPercentage += (engaged / assigned) * 100;
                engagementCount++;
            }

            if (!isNaN(feedback) && feedback > 0) {
                sumFeedback += feedback;
                feedbackCount++;
            }
        });

        const avgEngagement = engagementCount > 0 ? sumEngagementPercentage / engagementCount : 0;
        const avgFeedback = feedbackCount > 0 ? sumFeedback / feedbackCount : 0;

        const marksEngaged = (avgEngagement * 40) / 100;
        const marksFeedback = (avgFeedback / 10) * 30;
        const finalTotal = marksEngaged + marksFeedback;

        setEngagedMarks(marksEngaged);
        setFeedbackMarks(marksFeedback);
        setTotalMarks(finalTotal);

        handleTeachingChange(localRows, marksEngaged, marksFeedback, finalTotal);
    }, [localRows]);

    return (
        <div className="p-6 max-w-5xl mx-auto bg-white rounded-xl shadow-md space-y-4">
            <div className="mb-4 p-2 border border-gray-400 rounded bg-gray-100">
                <h1 className="text-2xl font-bold">1. Teaching, Learning and Evaluation (150 Marks)</h1>
                <div className="mt-2">
                    <h2 className="font-bold">a) Classroom Teaching</h2>
                    <ul className="list-disc ml-6">
                        <li>Lectures and Seminars</li>
                        <li>Tutorials</li>
                        <li>Lab Sessions and Practical</li>
                    </ul>
                    <div className="mt-2">
                        <p className="font-bold">NOTE:</p>
                        <ul className="list-disc ml-6">
                            <li>Number of hours can be the unit of assessment</li>
                            <li>Objective data for lectures taken to be obtained from sources official timetable and/or student's attendance record</li>
                            <li>If the faculty engages all of the workload assigned by the Area Chairperson/HoD, the marks scored will be full as per this category</li>
                            <li>It is recommended that a minimum of 75 marks must be scored in this category</li>
                        </ul>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-bold">Part B: Teaching, Learning and Evaluation</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border px-4 py-2">Name of Course</th>
                            <th className="border px-4 py-2">Total Assigned</th>
                            <th className="border px-4 py-2">Total Engaged</th>
                            <th className="border px-4 py-2">% Engaged</th>
                            <th className="border px-4 py-2">Feedback (1-10)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {localRows.map((row, index) => (
                            <tr key={index}>
                                <td className="border px-4 py-2">
                                    <input type="text" className="w-full p-2 border rounded-md"
                                        value={row.course}
                                        onChange={(e) => handleInputChange(index, 'course', e.target.value)}
                                        placeholder="Enter course name"
                                    />
                                </td>
                                <td className="border px-4 py-2">
                                    <input type="number" className="w-full p-2 border rounded-md"
                                        value={row.assigned}
                                        onChange={(e) => handleInputChange(index, 'assigned', e.target.value)}
                                        placeholder="Hours assigned"
                                    />
                                </td>
                                <td className="border px-4 py-2">
                                    <input type="number" className="w-full p-2 border rounded-md"
                                        value={row.engaged}
                                        onChange={(e) => handleInputChange(index, 'engaged', e.target.value)}
                                        placeholder="Hours engaged"
                                    />
                                </td>
                                <td className="border px-4 py-2">
                                    {row.assigned > 0 ? ((row.engaged / row.assigned) * 100).toFixed(2) + '%' : '0%'}
                                </td>
                                <td className="border px-4 py-2">
                                    <input type="number" min="0" max="10" className="w-full p-2 border rounded-md"
                                        value={row.feedback}
                                        onChange={(e) => handleInputChange(index, 'feedback', e.target.value)}
                                        placeholder="Rating (1-10)"
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="flex justify-between mt-4">
                    <button onClick={addRow} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">Add Row</button>
                </div>
            </div>

            <div className="text-lg font-semibold mt-4 space-y-1 p-2 border border-gray-300 rounded bg-gray-50">
                <p>Marks earned for total hour/sessions engaged = {engagedMarks.toFixed(2)}</p>
                <p>Marks earned for feedback = {feedbackMarks.toFixed(2)}</p>
                <p className="font-bold">Total Marks = {totalMarks.toFixed(2)} / 70</p>
            </div>
        </div>
    );
};

export default TeachingEvaluation;
