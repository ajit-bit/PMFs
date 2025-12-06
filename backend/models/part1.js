import mongoose from "mongoose";

const rowSchema = new mongoose.Schema({
  course: { type: String, default: "" },
  assigned: { type: Number, min: 0, default: 0 },
  engaged: { type: Number, min: 0, default: 0 },
  feedback: { type: Number, min: 0, max: 10, default: 0 }
});

const evaluationSchema = new mongoose.Schema({
  rows: [rowSchema],
  engagedMarks: { type: Number, default: 0 },
  feedbackMarks: { type: Number, default: 0 },
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });


// Examination Activity Schema
const activitySchema = new mongoose.Schema({
  label: { type: String, default: "" },
  detail: { type: String, default: "" },
  marks: { type: Number, min: 0, default: 0 },
});

// Examination Assessment Schema
const examinationAssessmentSchema = new mongoose.Schema({
  activities: [activitySchema],
  totalMarks: { type: Number, default: 0 },
});

// Innovation in Teaching Schema
const innovationSchema = new mongoose.Schema({
  innovations: [
    {
      courseName: { type: String, default: "" },
      innovation: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Journal Publications Schema
const journalSchema = new mongoose.Schema({
  entries: [
    {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Book Publications Schema
const bookPublicationSchema = new mongoose.Schema({
  books: [
    {
      details: { type: String, default: "" },
      publisherType: { 
        type: String, 
        enum: ["National", "International"], 
        default: "" 
      },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Conference Publications Schema
const conferenceSchema = new mongoose.Schema({
  conferences: [
    {
      conference: { type: String, default: "" },
      title: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Book Chapters Schema
const bookChaptersSchema = new mongoose.Schema({
  chapters: [
    {
      title: { type: String, default: "" },
      publisher: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Research Grants Schema
const researchGrantsSchema = new mongoose.Schema({
  grants: [
    {
      details: { type: String, default: "" },
      amount: { type: Number, default: 0 },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Patents Schema
const patentsSchema = new mongoose.Schema({
  patents: [
    {
      title: { type: String, default: "" },
      number: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Copyrights Schema
const copyrightsSchema = new mongoose.Schema({
  copyrights: [
    {
      title: { type: String, default: "" },
      number: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Review Work Schema
const reviewWorkSchema = new mongoose.Schema({
  reviews: [
    {
      workType: { type: String, default: "" },
      details: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// PhD Scholar Research Schema
const phdScholarResearchSchema = new mongoose.Schema({
  submitted: { type: Number, default: 0, min: 0 },
  defended: { type: Number, default: 0, min: 0 },
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Student Activities Schema
const studentActivitiesSchema = new mongoose.Schema({
  activities: [
    {
      details: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0 }
}, { timestamps: true });

// Faculty Activities Schema
const facultyActivitiesSchema = new mongoose.Schema({
  activities: [
    {
      activity: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0, max: 30 }
}, { timestamps: true });

// Interaction with Outside World Schema
const interactionSchema = new mongoose.Schema({
  interactions: [
    {
      details: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0, max: 30 }
}, { timestamps: true });

// Admin Support Schema
const adminSupportSchema = new mongoose.Schema({
  contributions: [
    {
      detail: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0, max: 50 }
}, { timestamps: true });

// Contribution to Society Schema
const contributionToSocietySchema = new mongoose.Schema({
  contributions: [
    {
      activity: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0, max: 10 }
}, { timestamps: true });

// Skill Enhancement Schema
const skillEnhancementSchema = new mongoose.Schema({
  activities: [
    {
      details: { type: String, default: "" },
      marks: { type: Number, min: 0, default: 0 }
    }
  ],
  totalMarks: { type: Number, default: 0, max: 50 }
}, { timestamps: true });

// Self Assessment Score Schema
const selfAssessmentScoreSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: [
      'Teaching, Learning and Evaluation Related',
      'Research and Academic Contributions',
      'Institution Building, Extension and Professional Development',
      'Skill enhancement and miscellaneous'
    ],
    default: 'Teaching, Learning and Evaluation Related'
  },
  score: {
    type: Number,
    default: 0
  },
  maxScore: {
    type: Number,
    default: 0
  }
});

// PMS Self Assessment Schema
const pmsSelfAssessmentSchema = new mongoose.Schema({
  scores: [selfAssessmentScoreSchema],
  totalScore: {
    type: Number,
    default: 0
  },
  scaledScore: {
    type: Number,
    default: 0
  }
});

// Department Assessment Score Schema
const DepartmentAssessmentScoreSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: [
      'Teaching, Learning and Evaluation Related',
      'Research and Academic Contributions',
      'Institution Building, Extension and Professional Development',
      'Skill enhancement and miscellaneous'
    ],
    default: 'Teaching, Learning and Evaluation Related'
  },
  score: {
    type: Number,
    default: 0
  },
  maxScore: {
    type: Number,
    default: 0
  }
});

// PMS Department Assessment Schema
const pmsDepartmentAssessmentSchema = new mongoose.Schema({
  scores: [DepartmentAssessmentScoreSchema],
  totalScore: {
    type: Number,
    default: 0
  },
  scaledScore: {
    type: Number,
    default: 0
  }
});

// College Assessment Score Schema
const CollegeAssessmentScoreSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: [
      'Teaching, Learning and Evaluation Related',
      'Research and Academic Contributions',
      'Institution Building, Extension and Professional Development',
      'Skill enhancement and miscellaneous'
    ],
    default: 'Teaching, Learning and Evaluation Related'
  },
  score: {
    type: Number,
    default: 0
  },
  maxScore: {
    type: Number,
    default: 0
  }
});

// PMS College Assessment Schema
const pmsCollegeAssessmentSchema = new mongoose.Schema({
  scores: [CollegeAssessmentScoreSchema],
  totalScore: {
    type: Number,
    default: 0
  },
  scaledScore: {
    type: Number,
    default: 0
  }
});

// List of Enclosures Schema
const enclosuresSchema = new mongoose.Schema({
  list: [
    {
      description: { 
        type: String, 
        default: ''
      }
    }
  ]
}, { timestamps: true });

// Main Faculty Schema
const facultySchema = new mongoose.Schema({
  Nameofcollege: { type: String, required: true },
  AcadmicYear: { type: String, required: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  presentAddress: { type: String, default: "" },
  permanentAddress: { type: String, default: "" },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  highestQualification: { type: String, default: "" },
  dob: { type: Date, required: true },
  age: { type: Number, min: 18, max: 100 },
  additionalQualifications: { type: String, default: "" },
  pursuingDegree: { type: String, default: "" },
  designation: { type: String, default: "" },
  yearsOfService: { type: String, default: "" },
  DOJCollege: { type: Date },
  DOJSVU: { type: Date },
  lastPromotionDate: { type: Date },

  // Present Basic Section
  basicLevel: { type: String, default: "" },
  basicCellNo: { type: String, default: "" },
  basicAsOnDate: { type: String, default: "" }, 
  Amount: { type: String, default: "" },

  teachingExperience: { type: String, default: "" },
  industryExperience: { type: String, default: "" },
  totalExperience: { type: String, default: "" },
 teachingEvaluation: evaluationSchema,
  innovationMarks: innovationSchema,
  examinationAssessment: examinationAssessmentSchema, 
  journalMarks: journalSchema,
  bookPublications: bookPublicationSchema,
  conferencePublications: conferenceSchema,
  bookChapters: bookChaptersSchema,
  researchGrants: researchGrantsSchema,
  patents: patentsSchema,
  copyrights: copyrightsSchema,
  reviewWork: reviewWorkSchema,
  phdScholarResearch: phdScholarResearchSchema,
  studentActivities: studentActivitiesSchema,
  facultyActivities: facultyActivitiesSchema,
  interactionWithOutsideWorld: interactionSchema,
  adminSupport: adminSupportSchema,
  contributionToSociety: contributionToSocietySchema,
  skillEnhancement: skillEnhancementSchema,
  pmsSelfAssessment: pmsSelfAssessmentSchema,
  pmsDepartmentAssessment: pmsDepartmentAssessmentSchema,
  pmsCollegeAssessment: pmsCollegeAssessmentSchema,
  listOfEnclosures: enclosuresSchema,
}, { timestamps: true });

// Create and Export Model
const Faculty = mongoose.model("Faculty", facultySchema);
export default Faculty;