import React, { useState } from "react";
import { MdOutlineFileDownload, MdOutlineCloudUpload, MdOutlineRefresh } from "react-icons/md";
import { IoCheckmarkCircle } from "react-icons/io5";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

function Header({
  subjects,
  sgpa,
  isPass,
  reportTitle,
  setReportTitle,
  onSaveReport,
  onClearReport,
  isSaving,
}) {
  const [justSaved, setJustSaved] = useState(false);

  function downloadPDF() {
    const doc = new jsPDF();

    // Header & Title
    doc.setFontSize(18);
    doc.setTextColor(13, 76, 201);
    doc.text(reportTitle || "Semester Assessment Report", 14, 18);

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Generated on: ${new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`, 14, 25);

    // Table Structure
    const columns = ["Course Name", "Credits", "Grade", "Grade Point"];
    const rows = subjects.map((s) => [s.name, s.credits, s.grade, s.points]);

    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: 32,
      theme: "grid",
      headStyles: { fillColor: [13, 76, 201], fontStyle: "bold" },
      styles: { fontSize: 10, cellPadding: 3 },
    });

    // Summary section
    const finalY = doc.lastAutoTable.finalY + 12;
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    const totalCredits = subjects.reduce((a, b) => a + (parseInt(b.credits) || 0), 0);
    doc.text(`Total Credits Earned: ${totalCredits}`, 14, finalY);
    doc.text(`SGPA: ${sgpa}`, 100, finalY);
    doc.text(`Result Status: ${isPass ? "PASS" : "FAIL"}`, 14, finalY + 8);

    const filename = `${(reportTitle || "Semester_Report").replace(/[^a-z0-9]/gi, "_")}.pdf`;
    doc.save(filename);
  }

  const handleSaveClick = async () => {
    if (onSaveReport) {
      const ok = await onSaveReport();
      if (ok) {
        setJustSaved(true);
        setTimeout(() => setJustSaved(false), 2500);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
        {/* Title & Semester Name */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              placeholder="e.g. Semester 5 Assessment"
              className="text-xl sm:text-2xl font-bold text-gray-900 bg-transparent hover:bg-gray-50 focus:bg-white border-b-2 border-transparent hover:border-gray-200 focus:border-[#004AC6] outline-none px-1 py-0.5 transition-colors rounded"
              title="Click to edit report title"
            />
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 px-1">
            Calculate your SGPA and save this report to your Firebase History.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {subjects.length > 0 && onClearReport && (
            <button
              onClick={onClearReport}
              className="cursor-pointer flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl border border-gray-200 transition-colors"
              title="Reset subjects"
            >
              <MdOutlineRefresh className="text-base" />
              <span>Clear</span>
            </button>
          )}

          {/* Save to History Button */}
          <button
            onClick={handleSaveClick}
            disabled={isSaving || subjects.length === 0}
            className={`cursor-pointer flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-all ${
              justSaved
                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                : subjects.length === 0
                ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60"
                : "bg-white text-[#004AC6] border-[#004AC6]/40 hover:bg-blue-50/60 shadow-xs"
            }`}
            title="Save this grade report to your Firebase History"
            id="save-report-btn"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-[#004AC6] border-t-transparent rounded-full animate-spin" />
            ) : justSaved ? (
              <IoCheckmarkCircle className="text-lg text-emerald-600" />
            ) : (
              <MdOutlineCloudUpload className="text-lg text-[#004AC6]" />
            )}
            <span>{justSaved ? "Saved to History!" : "Save to History"}</span>
          </button>

          {/* Download PDF Button */}
          <button
            onClick={downloadPDF}
            disabled={subjects.length === 0}
            className={`cursor-pointer flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white rounded-xl shadow-md transition-all ${
              subjects.length === 0
                ? "bg-gray-300 shadow-none cursor-not-allowed"
                : "bg-[#004AC6] hover:bg-[#003da6] shadow-blue-500/20"
            }`}
            title="Download report as PDF"
            id="download-pdf-btn"
          >
            <MdOutlineFileDownload className="text-lg" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
