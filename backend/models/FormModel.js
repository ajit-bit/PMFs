import mongoose from 'mongoose';

// File schema for uploaded documents
const FileSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  originalname: { type: String, required: true },
//  path: { type: String, required: true },
  size: { type: Number, required: true }
});

const formSchema = new mongoose.Schema({
  // Basic faculty information
  name: { type: String, required: true },
  
  
  // Store the complete form data
  formData: { type: mongoose.Schema.Types.Mixed },
  
  // Changed from [String] to [FileSchema] to properly store file objects
  uploadedFiles: [FileSchema],
  
  // Metadata
  submittedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Convert to ES module syntax
const FormModel = mongoose.model('Form', formSchema);

export default FormModel;