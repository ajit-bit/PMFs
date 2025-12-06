import React, { useState, useEffect } from 'react';

export default function ReviewWorkDetails({ onDataChange }) {
    const [rows, setRows] = useState([]);

    const addRow = () => {
        setRows([...rows, { workType: '', details: '', marks: 0 }]);
    };

    const handleChange = (index, field, value) => {
        const updatedRows = [...rows];
        updatedRows[index][field] = value;
        setRows(updatedRows);
    };

    const totalMarks = rows.reduce((sum, row) => sum + Number(row.marks || 0), 0);

    useEffect(() => {
        if (onDataChange) {
            onDataChange({ reviews: rows, totalMarks });
        }
    }, [rows, totalMarks, onDataChange]);

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">i) Review Work</h2>
            <p className="mb-2">- Conference papers: (Full papers = 20 Marks; Abstract = 10 Marks)</p>
            <p className="mb-4">- Ph.D. Thesis = 40 Marks</p>

            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr>
                        <th className="border border-gray-300 p-2">Type of the editorial/review work</th>
                        <th className="border border-gray-300 p-2">Details of the review work</th>
                        <th className="border border-gray-300 p-2">Marks</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index}>
                            <td className="border border-gray-300 p-2">
                                <input
                                    type="text"
                                    value={row.workType}
                                    onChange={(e) => handleChange(index, 'workType', e.target.value)}
                                    className="w-full p-1 border border-gray-300"
                                />
                            </td>
                            <td className="border border-gray-300 p-2">
                                <input
                                    type="text"
                                    value={row.details}
                                    onChange={(e) => handleChange(index, 'details', e.target.value)}
                                    className="w-full p-1 border border-gray-300"
                                />
                            </td>
                            <td className="border border-gray-300 p-2">
                                <input
                                    type="number"
                                    value={row.marks}
                                    onChange={(e) => handleChange(index, 'marks', e.target.value)}
                                    className="w-full p-1 border border-gray-300"
                                />
                            </td>
                        </tr>
                    ))}
                    <tr>
                        <td className="border border-gray-300 p-2" colSpan="2">
                            <strong>Total Marks:</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                            <strong>{totalMarks}</strong>
                        </td>
                    </tr>
                </tbody>
            </table>

            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded" onClick={addRow}>
                Add Row
            </button>
        </div>
    );
}
