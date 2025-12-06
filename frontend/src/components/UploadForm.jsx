import React from 'react';

const UploadForm = ({ formData, setFormData, setFiles }) => {
  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  return (
    <div>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="file"
        name="files"
        multiple
        onChange={handleFileChange}
        required
      />
    </div>
  );
};

export default UploadForm;
