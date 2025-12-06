import React, { useState, useEffect } from 'react';

export default function PhDScholarResearch({ onDataChange }) {
    const [submitted, setSubmitted] = useState(0);
    const [defended, setDefended] = useState(0);

    const totalMarks = submitted * 50 + defended * 70;

    // Whenever submitted or defended changes, notify parent
    useEffect(() => {
        onDataChange({
            submitted,
            defended,
            totalMarks,
        });
    }, [submitted, defended, totalMarks, onDataChange]);

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">j) Ph.D. Scholar's Research</h2>
            <p className="mb-2">- Submitted = 50 Marks</p>
            <p className="mb-4">- Awarded = 70 Marks</p>

            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr>
                        <th className="border border-gray-300 p-2">Details</th>
                        <th className="border border-gray-300 p-2">Number of PhD Scholars</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border border-gray-300 p-2">Thesis Submitted</td>
                        <td className="border border-gray-300 p-2">
                            <input
                                type="number"
                                value={submitted}
                                onChange={(e) => setSubmitted(Number(e.target.value))}
                                className="w-full p-1 border border-gray-300"
                            />
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-gray-300 p-2">Thesis Defended</td>
                        <td className="border border-gray-300 p-2">
                            <input
                                type="number"
                                value={defended}
                                onChange={(e) => setDefended(Number(e.target.value))}
                                className="w-full p-1 border border-gray-300"
                            />
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-gray-300 p-2 font-bold">Total Marks</td>
                        <td className="border border-gray-300 p-2 font-bold">{totalMarks}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
