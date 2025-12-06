import React from "react";
import '../styles/style1.css';

const FacultyForm = ({ formData, handleChange }) => {
    return (
        <form className="faculty-form">
            <h2>Faculty Information Form</h2>
            <label>
  Name of the constituent college: 
  <input 
    type="text" 
    name="Nameofcollege" 
    value={formData.Nameofcollege} 
    onChange={handleChange} 
    required 
  />
</label>

<label>
  Faculty Performance Management System (PMS - Draft) ACADEMIC YEAR (1st July-30th June):  
  <input 
    type="text" 
    name="AcadmicYear" 
    value={formData.AcadmicYear} 
    onChange={handleChange} 
    required 
  />
</label>

            <label>Name: <input type="text" name="name" value={formData.name} onChange={handleChange} required /></label>
            <label>Dept./Section/Center and Emp. Code: <input type="text" name="department" value={formData.department} onChange={handleChange} required /></label>

            <label>Present Address: <input type="text" name="presentAddress" value={formData.presentAddress} onChange={handleChange} required /></label>
            <label>Permanent Address: <input type="text" name="permanentAddress" value={formData.permanentAddress} onChange={handleChange} required /></label>

            <label>Email: <input type="email" name="email" value={formData.email} onChange={handleChange} required /></label>
            <label>Mobile No: <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} required /></label>

            <label>Highest Qualification: <input type="text" name="highestQualification" value={formData.highestQualification} onChange={handleChange} required /></label>
            <label>Date of Birth: <input type="date" name="dob" value={formData.dob} onChange={handleChange} required /></label>
            <label>Age: <input type="number" name="age" value={formData.age} onChange={handleChange} required /></label>

            <label>Additional Qualifications: <input type="text" name="additionalQualifications" value={formData.additionalQualifications} onChange={handleChange} /></label>
            <label>Pursuing Degree/Certification: <input type="text" name="pursuingDegree" value={formData.pursuingDegree} onChange={handleChange} /></label>

            <label>Designation: <input type="text" name="designation" value={formData.designation} onChange={handleChange} required /></label>
            <label>Years of Service: <input type="text" name="yearsOfService" value={formData.yearsOfService} onChange={handleChange} required /></label>
            <label>DOJ College: <input type="date" name="DOJCollege" value={formData.DOJCollege} onChange={handleChange} required /></label>
            <label>DOJ SVU: <input type="date" name="DOJSVU" value={formData.DOJSVU} onChange={handleChange} required /></label>
            <label>Date of Last Promotion: <input type="date" name="lastPromotionDate" value={formData.lastPromotionDate} onChange={handleChange} required /></label>

            <h3>Present Basic</h3>
            <label>Level: <input type="text" name="basicLevel" value={formData.basicLevel} onChange={handleChange} /></label>
            <label>Cell No.: <input type="text" name="basicCellNo" value={formData.basicCellNo} onChange={handleChange} /></label>
            <label>As on (1st July or 1st January): <input type="text" name="basicAsOnDate" value={formData.basicAsOnDate} onChange={handleChange} /></label>
            <label>
  ₹ Amount: 
  <input 
    type="text" 
    name="Amount" 
    value={formData.Amount} 
    onChange={handleChange} 
    required 
  />
</label>

            <label>Teaching Experience: <input type="text" name="teachingExperience" value={formData.teachingExperience} onChange={handleChange} required /></label>
            <label>Industry Experience: <input type="text" name="industryExperience" value={formData.industryExperience} onChange={handleChange} required /></label>
            <label>Total Experience: <input type="text" name="totalExperience" value={formData.totalExperience} onChange={handleChange} required /></label>
        </form>
    );
};

export default FacultyForm;
