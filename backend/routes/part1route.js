import express from "express";
import Faculty from "../models/part1.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Get name from form data or use a timestamp if not available
    const folderName = req.body.name ? 
      req.body.name.replace(/\s+/g, '') : 
      'user_' + Date.now();
    
    const uploadPath = path.join(__dirname, '..', 'uploads', folderName);
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/faculty", upload.array('files'), async (req, res) => {
  try {
    // Check if formData exists in the request
    if (!req.body.formData) {
      return res.status(400).json({ error: "Form data is missing" });
    }

    // Parse the JSON string into an object
    let formData;
    try {
      formData = JSON.parse(req.body.formData);
    } catch (error) {
      return res.status(400).json({ error: "Invalid form data format" });
    }

    // Handle uploaded files
    const fileNames = req.files ? req.files.map(file => file.filename) : [];

    // Rename patent to patents to match backend expectations
    if (formData.patent && !formData.patents) {
      formData.patents = formData.patent;
      delete formData.patent;
    }

    // Create new faculty document
    const newFaculty = new Faculty({
      ...formData,
      uploadedFiles: fileNames
    });

    await newFaculty.save();

    res.status(200).json({
      message: "✅ Faculty data saved successfully!",
      data: newFaculty
    });

  } catch (error) {
    console.error("❌ Error saving faculty data:", error);
    res.status(500).json({
      error: "Failed to save faculty data",
      details: error.message
    });
  }
});

export default router;