import React, { useState, useEffect } from "react";
import axios from "axios";

// Page 1 Components
import FacultyForm from "./components/part1";

// Page 2 Components
import TeachingEvaluation from "./components/part2";
import Innovation from "./components/part3";
import ExaminationAssessmentTable from "./components/part4";

// Page 3 Components
import JournalPublication from "./components/part5";
import BookPublications from "./components/part6";
import ConferencePublications from "./components/part7";
import BookChapters from "./components/part8";
import ResearchGrants from "./components/part9";
import Patents from "./components/part10";
import Copyrights from "./components/part11";
import ReviewWork from "./components/part12";
import PhdScholar from "./components/part13";

// Page 4 Components
import StudentActivity from "./components/part14";
import FacultyActivityMarks from "./components/part15";
import InteractionWithOutsideWorld from "./components/part16";
import Admin from "./components/part17";
import ContributionToSociety from "./components/part18";

// Page 5 Components
import SkillEnhancement from "./components/part19";

// Page 6 Components
import PMSTable from "./components/part20";
import PMSTable1 from "./components/part21";
import PMSTable2 from "./components/part22";

// Page 7 Components
import ListOfEnclosures from "./components/part23";
import UploadForm from "./components/UploadForm";

const App = () => {
  const [files, setFiles] = useState([]);

  const [formData, setFormData] = useState({
    Nameofcollege: "",
    AcadmicYear: "",
    name: "",
    department: "",
    presentAddress: "",
    permanentAddress: "",
    email: "",
    mobile: "",
    highestQualification: "",
    dob: "",
    age: "",
    additionalQualifications: "",
    pursuingDegree: "",
    designation: "",
    yearsOfService: "",
    DOJCollege: "",
    DOJSVU: "",
    lastPromotionDate: "",
    basicLevel: "",
    basicCellNo: "",
    basicAsOnDate: "",
    Amount: "",

    teachingExperience: "",
    industryExperience: "",
    totalExperience: "",
    teachingEvaluation: {
      rows: [],
      total: 0,
      engagedMarks: 0,
      feedbackMarks: 0,
    },
    innovationMarks: { innovations: [], totalMarks: 0 },
    examinationAssessment: { rows: [], total: 0 },
    journalMarks: { entries: [], totalMarks: 0 },
    bookPublications: { books: [], totalMarks: 0 },
    conferencePublications: { conferences: [], totalMarks: 0 },
    bookChapters: { chapters: [], totalMarks: 0 },
    researchGrants: { grants: [], totalMarks: 0 },
    patent: { patents: [], totalMarks: 0 },
    copyrights: { copyrights: [], totalMarks: 0 },
    reviewWork: { reviews: [], totalMarks: 0 },
    phdScholarResearch: { submitted: 0, defended: 0, totalMarks: 0 },
    studentActivities: { activities: [], totalMarks: 0 },
    facultyActivities: { activities: [], totalMarks: 0 },
    interactionWithOutsideWorld: { interactions: [], totalMarks: 0 },
    adminSupport: { contributions: [], totalMarks: 0 },
    contributionToSociety: { contributions: [], totalMarks: 0 },
    skillEnhancement: { activities: [], totalMarks: 0 },
    pmsSelfAssessment: {
      scores: [
        { category: "teaching", score: 0, maxScore: 150 },
        { category: "research", score: 0, maxScore: 150 },
        { category: "institution", score: 0, maxScore: 150 },
        { category: "skill", score: 0, maxScore: 50 },
      ],
      totalScore: 0,
      scaledScore: 0,
    },
    pmsDepartmentAssessment: {
      scores: [
        { category: "teaching", score: 0, maxScore: 150 },
        { category: "research", score: 0, maxScore: 150 },
        { category: "institution", score: 0, maxScore: 150 },
        { category: "skill", score: 0, maxScore: 50 },
      ],
      totalScore: 0,
      scaledScore: 0,
    },
    pmsCollegeAssessment: {
      scores: [
        { category: "teaching", score: 0, maxScore: 150 },
        { category: "research", score: 0, maxScore: 150 },
        { category: "institution", score: 0, maxScore: 150 },
        { category: "skill", score: 0, maxScore: 50 },
      ],
      totalScore: 0,
      scaledScore: 0,
    },
    listOfEnclosures: { list: [] },
  });

  // Calculate section totals
  const [sectionTotals, setSectionTotals] = useState({
    section2Total: 0,
    section3Total: 0,
    section4Total: 0,
    section5Total: 0,
    grandTotal: 0,
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 7;

  // Update section totals whenever formData changes
  useEffect(() => {
    const section2Total =
      (formData.teachingEvaluation?.total || 0) +
      (formData.innovationMarks?.totalMarks || 0) +
      (formData.examinationAssessment?.total || 0);

    const section3Total =
      (formData.journalMarks?.totalMarks || 0) +
      (formData.bookPublications?.totalMarks || 0) +
      (formData.conferencePublications?.totalMarks || 0) +
      (formData.bookChapters?.totalMarks || 0) +
      (formData.researchGrants?.totalMarks || 0) +
      (formData.patent?.totalMarks || 0) +
      (formData.copyrights?.totalMarks || 0) +
      (formData.reviewWork?.totalMarks || 0) +
      (formData.phdScholarResearch?.totalMarks || 0);

    const section4Total =
      (formData.studentActivities?.totalMarks || 0) +
      (formData.facultyActivities?.totalMarks || 0) +
      (formData.interactionWithOutsideWorld?.totalMarks || 0) +
      (formData.adminSupport?.totalMarks || 0) +
      (formData.contributionToSociety?.totalMarks || 0);

    const section5Total = formData.skillEnhancement?.totalMarks || 0;

    const grandTotal =
      section2Total + section3Total + section4Total + section5Total;

    setSectionTotals({
      section2Total,
      section3Total,
      section4Total,
      section5Total,
      grandTotal,
    });
  }, [formData]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.department.trim()
    ) {
      alert("❌ Name, Email, and Department are required!");
      return;
    }
    console.log("📤 Submitting Data:", JSON.stringify(formData, null, 2));

    try {
      const data = new FormData();

      data.append("formData", JSON.stringify(formData));

      for (let i = 0; i < files.length; i++) {
        data.append("files", files[i]);
      }

      const response = await axios.post(
        "http://localhost:8000/api/faculty",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("✅ Server Response:", response.data);

      if (response.status === 200) {
        alert("Form submitted successfully!");
        resetFormData();
        setFiles([]);
        setCurrentPage(1);
      } else {
        alert("❌ Failed to submit form.");
      }
    } catch (error) {
      console.error("❌ Error submitting form:", error);
      alert("❌ Error submitting form.");
    }
  };

  const resetFormData = () => {
    setFormData({
      Nameofcollege: "",
      AcadmicYear: "",
      name: "",
      department: "",
      presentAddress: "",
      permanentAddress: "",
      email: "",
      mobile: "",
      highestQualification: "",
      dob: "",
      age: "",
      additionalQualifications: "",
      pursuingDegree: "",
      designation: "",
      yearsOfService: "",
      DOJCollege: "",
      DOJSVU: "",
      lastPromotionDate: "",
      basicLevel: "",
      basicCellNo: "",
      basicAsOnDate: "",
      Amount: "",
      teachingExperience: "",
      industryExperience: "",
      totalExperience: "",
      teachingEvaluation: {
        rows: [],
        total: 0,
        engagedMarks: 0,
        feedbackMarks: 0,
      },
      innovationMarks: { innovations: [], totalMarks: 0 },
      examinationAssessment: { rows: [], total: 0 },
      journalMarks: { entries: [], totalMarks: 0 },
      bookPublications: { books: [], totalMarks: 0 },
      conferencePublications: { conferences: [], totalMarks: 0 },
      bookChapters: { chapters: [], totalMarks: 0 },
      researchGrants: { grants: [], totalMarks: 0 },
      patent: { patents: [], totalMarks: 0 },
      copyrights: { copyrights: [], totalMarks: 0 },
      reviewWork: { reviews: [], totalMarks: 0 },
      phdScholarResearch: { submitted: 0, defended: 0, totalMarks: 0 },
      studentActivities: { activities: [], totalMarks: 0 },
      facultyActivities: { activities: [], totalMarks: 0 },
      interactionWithOutsideWorld: { interactions: [], totalMarks: 0 },
      adminSupport: { contributions: [], totalMarks: 0 },
      contributionToSociety: { contributions: [], totalMarks: 0 },
      skillEnhancement: { activities: [], totalMarks: 0 },
      pmsSelfAssessment: {
        scores: [
          { category: "teaching", score: 0, maxScore: 150 },
          { category: "research", score: 0, maxScore: 150 },
          { category: "institution", score: 0, maxScore: 150 },
          { category: "skill", score: 0, maxScore: 50 },
        ],
        totalScore: 0,
        scaledScore: 0,
      },
      pmsDepartmentAssessment: {
        scores: [
          { category: "teaching", score: 0, maxScore: 150 },
          { category: "research", score: 0, maxScore: 150 },
          { category: "institution", score: 0, maxScore: 150 },
          { category: "skill", score: 0, maxScore: 50 },
        ],
        totalScore: 0,
        scaledScore: 0,
      },
      pmsCollegeAssessment: {
        scores: [
          { category: "teaching", score: 0, maxScore: 150 },
          { category: "research", score: 0, maxScore: 150 },
          { category: "institution", score: 0, maxScore: 150 },
          { category: "skill", score: 0, maxScore: 50 },
        ],
        totalScore: 0,
        scaledScore: 0,
      },
      listOfEnclosures: { list: [] },
    });
  };

  const SectionSummary = ({ title, total }) => (
    <div className="bg-blue-50 p-4 rounded-md my-6 border border-blue-200">
      <h3 className="text-lg font-semibold text-blue-800">{title} Summary</h3>
      <div className="flex justify-between items-center mt-2">
        <span className="font-medium">Total Marks:</span>
        <span className="text-xl font-bold text-blue-700">{total}</span>
      </div>
    </div>
  );

  const ComprehensiveSummary = () => (
    <div className="bg-indigo-50 p-6 rounded-xl my-8 shadow-sm">
      <h2 className="text-2xl font-bold text-indigo-900 mb-6">
        Self Performance Summary
      </h2>

      <div className="space-y-4">
        {/* Row 1 */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
          <span className="text-lg font-medium text-gray-800">
            Teaching, Learning and Evaluation Related (150 Marks)
          </span>
          <span className="text-xl font-semibold text-blue-700">
            {sectionTotals.section2Total}
          </span>
        </div>

        {/* Row 2 */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
          <span className="text-lg font-medium text-gray-800">
            Research and Academic Contributions (150 Marks)
          </span>
          <span className="text-xl font-semibold text-green-700">
            {sectionTotals.section3Total}
          </span>
        </div>

        {/* Row 3 */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
          <span className="text-lg font-medium text-gray-800">
            Institution Building, Extension and Professional Development (150
            Marks)
          </span>
          <span className="text-xl font-semibold text-purple-700">
            {sectionTotals.section4Total}
          </span>
        </div>

        {/* Row 4 */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
          <span className="text-lg font-medium text-gray-800">
            Skill Enhancement and Miscellaneous (50 Marks)
          </span>
          <span className="text-xl font-semibold text-orange-700">
            {sectionTotals.section5Total}
          </span>
        </div>
      </div>
    </div>
  );

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow bg-gray-50">
        <div className="max-w-5xl mx-auto py-6 sm:px-6 lg:px-8 bg-white shadow-sm my-6 rounded-lg">
          <div className="app-container p-4 max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-800">
                Faculty Performance Management System
              </h1>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
            </div>

            {/* PAGE 1 */}
            <div style={{ display: currentPage === 1 ? "block" : "none" }}>
              <FacultyForm formData={formData} handleChange={handleChange} />
            </div>

            {/* PAGE 2 */}
            <div style={{ display: currentPage === 2 ? "block" : "none" }}>
              <TeachingEvaluation
                rows={formData.teachingEvaluation.rows}
                total={formData.teachingEvaluation.total}
                engagedMarks={formData.teachingEvaluation.engagedMarks}
                feedbackMarks={formData.teachingEvaluation.feedbackMarks}
                handleTeachingChange={(
                  rows,
                  total,
                  engagedMarks,
                  feedbackMarks
                ) =>
                  setFormData((prev) => ({
                    ...prev,
                    teachingEvaluation: {
                      rows,
                      total,
                      engagedMarks,
                      feedbackMarks,
                    },
                  }))
                }
              />

              <Innovation
                rows={formData.innovationMarks.innovations}
                totalMarks={formData.innovationMarks.totalMarks}
                handleInnovationChange={(rows, totalMarks) =>
                  setFormData((prev) => ({
                    ...prev,
                    innovationMarks: { innovations: rows, totalMarks },
                  }))
                }
              />

              <ExaminationAssessmentTable
                data={formData.examinationAssessment}
                onDataChange={(updatedData) =>
                  setFormData((prev) => ({
                    ...prev,
                    examinationAssessment: updatedData,
                  }))
                }
              />

              <SectionSummary
                title="Teaching Section"
                total={sectionTotals.section2Total}
              />
            </div>

            {/* PAGE 3 */}
            <div style={{ display: currentPage === 3 ? "block" : "none" }}>
              <JournalPublication
                onDataChange={(data) =>
                  setFormData((prev) => ({ ...prev, journalMarks: data }))
                }
              />

              <BookPublications
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    bookPublications: data,
                  }))
                }
              />

              <ConferencePublications
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    conferencePublications: data,
                  }))
                }
              />

              <BookChapters
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    bookChapters: data,
                  }))
                }
              />

              <ResearchGrants
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    researchGrants: data,
                  }))
                }
              />

              <Patents
                onChange={(data) =>
                  setFormData((prev) => ({ ...prev, patent: data }))
                }
              />

              <Copyrights
                onChange={(data) =>
                  setFormData((prev) => ({ ...prev, copyrights: data }))
                }
              />

              <ReviewWork
                onDataChange={(data) =>
                  setFormData((prev) => ({ ...prev, reviewWork: data }))
                }
              />

              <PhdScholar
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    phdScholarResearch: data,
                  }))
                }
              />

              <SectionSummary
                title="Research Section"
                total={sectionTotals.section3Total}
              />
            </div>

            {/* PAGE 4 */}
            <div style={{ display: currentPage === 4 ? "block" : "none" }}>
              <StudentActivity
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    studentActivities: data,
                  }))
                }
              />

              <FacultyActivityMarks
                onDataChange={(activities, totalMarks) =>
                  setFormData((prev) => ({
                    ...prev,
                    facultyActivities: { activities, totalMarks },
                  }))
                }
              />

              <InteractionWithOutsideWorld
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    interactionWithOutsideWorld: data,
                  }))
                }
              />

              <Admin
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    adminSupport: data,
                  }))
                }
              />

              <ContributionToSociety
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    contributionToSociety: data,
                  }))
                }
              />
            </div>

            {/* PAGE 5 */}
            <div style={{ display: currentPage === 5 ? "block" : "none" }}>
              <SkillEnhancement
                onDataChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    skillEnhancement: data,
                  }))
                }
              />
            </div>

            {/* PAGE 6 */}
            <div style={{ display: currentPage === 6 ? "block" : "none" }}>
              <ComprehensiveSummary />

              <PMSTable
                onChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    pmsSelfAssessment: data,
                  }))
                }
                sectionTotals={sectionTotals}
              />

              <PMSTable1
                onChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    pmsDepartmentAssessment: data,
                  }))
                }
              />

              <PMSTable2
                onChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    pmsCollegeAssessment: data,
                  }))
                }
              />
            </div>

            {/* PAGE 7 */}
            <div style={{ display: currentPage === 7 ? "block" : "none" }}>
              <ListOfEnclosures
                data={
                  formData.listOfEnclosures.list.length > 0
                    ? formData.listOfEnclosures
                    : { list: [{ description: "" }] }
                }
                onChange={(data) =>
                  setFormData((prev) => ({
                    ...prev,
                    listOfEnclosures: data,
                  }))
                }
              />

              <div className="my-8 p-6 bg-gray-50 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">
                  Supporting Documents Upload
                </h2>
                <UploadForm
                  formData={formData}
                  setFormData={setFormData}
                  files={files}
                  setFiles={setFiles}
                />
              </div>
              {/* Submit button removed from here; now in navigation */}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex justify-between">
              {currentPage > 1 ? (
                <button
                  type="button"
                  onClick={goToPreviousPage}
                  className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Previous
                </button>
              ) : (
                <div />
              )}

              {currentPage < totalPages ? (
                <button
                  type="button"
                  onClick={goToNextPage}
                  className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600"
                >
                  Submit Form
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white text-center p-4">
        <p>
          © {new Date().getFullYear()} Faculty Performance Management System
        </p>
      </footer>
    </div>
  );
};

export default App;
