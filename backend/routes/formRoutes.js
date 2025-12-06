import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import FormModel from '../models/FormModel.js';

const router = express.Router();

// Get the directory name in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const formData = req.body.formData ? JSON.parse(req.body.formData) : {};
    const folderName = formData.name ? formData.name.replace(/\s+/g, '_') : req.body.name.replace(/\s+/g, '_');
    const uploadPath = path.join(__dirname, '..', 'uploads', folderName);
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB file size limit
});

// Legacy route for backward compatibility
router.post('/submit-form', upload.array('files'), async (req, res) => {
  try {
    // Create file objects instead of just filenames
    const uploadedFiles = req.files.map(file => ({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      size: file.size
    }));

    const formEntry = new FormModel({
      name: req.body.name,
      uploadedFiles: uploadedFiles
    });

    await formEntry.save();
    res.status(200).json({ message: 'Form submitted successfully' });
  } catch (err) {
    console.error('Error submitting form:', err);
    res.status(500).json({ error: err.message });
  }
});

// New comprehensive route for faculty form submission
router.post('/faculty', upload.array('files'), async (req, res) => {
  try {
    // Parse the JSON form data
    const formData = JSON.parse(req.body.formData);
    
    // Process file information
    const uploadedFiles = req.files.map(file => ({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      size: file.size
    }));

    // Create a new form document
    const facultyForm = new FormModel({
      name: formData.name,
      formData: formData,
      uploadedFiles: uploadedFiles,
      submittedAt: new Date()
    });

    // Save to database
    await facultyForm.save();
    
    console.log(`Faculty form submitted: ${formData.name}`);
    res.status(200).json({ 
      success: true, 
      message: 'Faculty evaluation form submitted successfully',
      facultyId: facultyForm._id
    });
  } catch (err) {
    console.error('Error submitting faculty form:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to submit faculty evaluation form', 
      error: err.message 
    });
  }
});

// Get all forms
router.get('/faculty', async (req, res) => {
  try {
    const forms = await FormModel.find({}, {
     
    });
    res.status(200).json(forms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get form by ID
router.get('/faculty/:id', async (req, res) => {
  try {
    const form = await FormModel.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    res.status(200).json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;