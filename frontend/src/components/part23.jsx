import React from "react";

const ListOfEnclosures = ({ data, onChange }) => {
  const rows = data?.list?.length > 0 ? data.list : [{ description: "" }]; // Initialize with one row if empty

  const addRow = () => {
    const updatedRows = [...rows, { description: "" }];
    onChange({ list: updatedRows });
  };

  const handleInputChange = (index, value) => {
    const updatedRows = [...rows];
    updatedRows[index].description = value;
    onChange({ list: updatedRows });
  };

  return (
    <div className="p-4 mt-8">
      <h1 className="font-semibold mb-4">
        4e. List of Enclosures: (Please attach copies of certificates, sanction
        orders, papers, etc. wherever necessary)
      </h1>
      <table className="border border-black w-full text-left">
        <thead>
          <tr>
            <th className="border border-black px-4 py-2">Sr. No.</th>
            <th className="border border-black px-4 py-2">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="border border-black px-4 py-2">{index + 1}</td>
              <td className="border border-black px-4 py-2">
                <input
                  type="text"
                  className="w-full p-1 border border-gray-300"
                  value={row.description}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  placeholder="Enter description"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={addRow}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
      >
        Add Row
      </button>
    </div>
  );
};

export default ListOfEnclosures;



