import React, { useState, useEffect } from "react";

const ConferencePublications = ({ onDataChange }) => {
  const [conferences, setConferences] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);

  const handleChange = (index, event) => {
    const { name, value } = event.target;
    setConferences(prev =>
      prev.map((conf, i) => i === index ? { ...conf, [name]: value } : conf)
    );
  };

  const addRow = () => {
    setConferences([...conferences, { conference: "", title: "", marks: "" }]);
  };

  useEffect(() => {
    const total = conferences.reduce((sum, conf) => {
      const marks = parseFloat(conf.marks);
      return sum + (isNaN(marks) ? 0 : marks);
    }, 0);
    setTotalMarks(total);

    // ✅ Update parent with current data
    onDataChange({
      conferences: conferences.filter(conf => conf.conference.trim() && conf.title.trim()),
      totalMarks: total
    });
  }, [conferences, onDataChange]);

  return (
    <div>
      <h2>Conference Publications</h2>
      
      <div style={{ marginBottom: "15px", padding: "10px", backgroundColor: "#f9f9f9", border: "1px solid #ddd", borderRadius: "4px" }}>
        <p style={{ marginBottom: "8px" }}>
          <strong>d) Conferences</strong>
        </p>
        <p style={{ marginBottom: "8px" }}>
          The Institute encourages the faculty to participate in international as well as
          national conferences by financially supporting it.
        </p>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", marginBottom: "8px" }}>
          <li>
            Presentation and publication of full paper/Abstract/Poster in International
            Conferences (30/20/10 Marks for First author and 25/15/5 for other authors)
          </li>
          <li>
            Presentation and publication of full paper/Abstract/Poster in National
            Conferences/In-house Conferences (20/10/5 Marks for First Author and 15/10/5 for
            other authors)
          </li>
          <li>
            Track Chair/ Technical Program Committee(TPC) Member = 10 Marks
          </li>
        </ul>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Conference</th>
            <th>Title</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {conferences.map((conf, index) => (
            <tr key={index}>
              <td>
                <input
                  type="text"
                  name="conference"
                  value={conf.conference}
                  onChange={(e) => handleChange(index, e)}
                />
              </td>
              <td>
                <input
                  type="text"
                  name="title"
                  value={conf.title}
                  onChange={(e) => handleChange(index, e)}
                />
              </td>
              <td>
                <input
                  type="number"
                  name="marks"
                  value={conf.marks}
                  onChange={(e) => handleChange(index, e)}
                />
              </td>
            </tr>
          ))}
          {/* Add the total row here */}
          <tr>
            <td colSpan="2" style={{ textAlign: "right" }}>
              <td>Total Marks:</td>
            </td>
            <td>{totalMarks}</td>
          </tr>
        </tbody>
      </table>
      <button onClick={addRow} style={{ marginTop: "10px" }}>
        Add Row
      </button>
    </div>
  );
};

export default ConferencePublications;
