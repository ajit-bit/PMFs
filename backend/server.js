import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import FormModel from "./models/FormModel.js";
import part1Routes from "./routes/part1route.js";

// Set up __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cors());

// Configure multer storage for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Create folder based on faculty name or email if provided
    const formData = req.body.formData ? JSON.parse(req.body.formData) : {};
    const folderName = formData.name ? formData.name.replace(/\s+/g, '_') : 'unnamed_faculty';
    const uploadPath = path.join(__dirname, 'uploads', folderName);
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

// Faculty form submission endpoint that matches the React frontend
app.post('/api/faculty', upload.array('files'), async (req, res) => {
  try {
    // Parse the JSON form data
    const formData = JSON.parse(req.body.formData);
    
    // Process file information as proper objects, not strings
    const uploadedFiles = req.files.map(file => ({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      size: file.size
    }));

    // Create a new form document
    const facultyForm = new FormModel({
      // Basic faculty info
      name: formData.name,
      department: formData.department,
      email: formData.email,
      mobile: formData.mobile,
      designation: formData.designation,
      
      // All other form data
      formData: formData,
      
      // File uploads info - now properly structured as objects
      uploadedFiles: uploadedFiles,
      
      // Metadata
      submittedAt: new Date()
    });

    // Save to database
    await facultyForm.save();
    
    console.log(`Faculty form submitted: ${formData.name} (${formData.department})`);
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

// Get all faculty submissions
app.get('/api/faculty', async (req, res) => {
  try {
    const faculties = await FormModel.find({}, {
      name: 1, 
      department: 1, 
      email: 1, 
      designation: 1,
      submittedAt: 1
    });
    res.status(200).json(faculties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a specific faculty submission by ID
app.get('/api/faculty/:id', async (req, res) => {
  try {
    const faculty = await FormModel.findById(req.params.id);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty record not found' });
    }
    res.status(200).json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a faculty submission
app.delete('/api/faculty/:id', async (req, res) => {
  try {
    const faculty = await FormModel.findById(req.params.id);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty record not found' });
    }
    
    // Delete associated files
    if (faculty.uploadedFiles && faculty.uploadedFiles.length > 0) {
      faculty.uploadedFiles.forEach(file => {
        try {
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        } catch (err) {
          console.error(`Error deleting file ${file.path}:`, err);
        }
      });
    }
    
    await FormModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Faculty record deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Other routes
app.use("/api", part1Routes);

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("❌ Error: MONGO_URI is not defined in .env file");
    process.exit(1);
}

mongoose
    .connect(MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(() => {
        console.log("✅ MongoDB Connected Successfully");
        app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err);
        process.exit(1);
    });

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    console.error("⚠️ Server Error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
});

export default app;