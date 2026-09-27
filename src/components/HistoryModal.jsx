import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { subscribeUserReports, deleteReport } from "../firebase/historyService";
import {
  IoClose,
  IoTrashOutline,
  IoDownloadOutline,
  IoFolderOpenOutline,
  IoSearchOutline,
  IoChevronDown,
  IoChevronUp,
  IoCalendarOutline,
  IoCheckmarkCircle,
  IoAlertCircle,
  IoAddOutline,
} from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa6";
import { MdOutlineHistoryEdu } from "react-icons/md";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function HistoryModal({
  isOpen,
  onClose,
  onLoadReport,
  onOpenAuth,
  showToast,
}) {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [permissionError, setPermissionError] = useState(false);

  // Subscribe to reports
  useEffect(() => {
    if (!isOpen) return;

    if (!user) {
      setReports([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setPermissionError(false);
    const unsubscribe = subscribeUserReports(
      user.uid,
      (data) => {
        setReports(data);
        setLoading(false);
      },
      (error) => {
        console.error("Failed to load reports:", error);
        if (error?.code === "permission-denied" || error?.message?.includes("permissions")) {
          setPermissionError(true);
        }
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isOpen, user]);

  if (!isOpen) return null;

  // Filtered reports
  const filteredReports = reports.filter((rep) => {
    const query = searchQuery.toLowerCase();
    const titleMatch = (rep.title || "").toLowerCase().includes(query);
    const semesterMatch = (rep.semester || "").toLowerCase().includes(query);
    const subjectMatch = (rep.subjects || []).some((s) =>
      (s.name || "").toLowerCase().includes(query)
    );
    return titleMatch || semesterMatch || subjectMatch;
  });

  // Handle Download PDF for a historical report
  const handleDownloadHistoryPDF = (report) => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.setTextColor(13, 76, 201);
      doc.text("Semester Assessment Report", 14, 18);

      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text(`Report: ${report.title || "Grade Report"}`, 14, 25);
      doc.text(
        `Generated Date: ${report.createdAtFormatted || new Date().toLocaleDateString()}`,
        14,
        31
      );

      const columns = ["Course Name", "Credits", "Grade", "Grade Point"];
      const rows = (report.subjects || []).map((s) => [
        s.name,
        s.credits,
        s.grade,
        s.points,
      ]);

      autoTable(doc, {
        head: [columns],
        body: rows,
        startY: 37,
        theme: "grid",
        headStyles: { fillColor: [13, 76, 201], fontStyle: "bold" },
        styles: { fontSize: 10, cellPadding: 3.5 },
      });

      const finalY = doc.lastAutoTable.finalY + 12;
      doc.setFontSize(11);
      doc.setTextColor(30, 41, 59);
      doc.text(`Total Credits Earned: ${report.totalCredits || 0}`, 14, finalY);
      doc.text(`SGPA: ${report.sgpa || "0.00"}`, 100, finalY);
      doc.text(
        `Result Status: ${report.isPass ? "PASS" : "FAIL"}`,
        14,
        finalY + 8
      );

      const fileName = `${(report.title || "Grade_Report").replace(/[^a-z0-9]/gi, "_")}.pdf`;
      doc.save(fileName);
      if (showToast) showToast("PDF downloaded successfully!");
    } catch (err) {
      console.error("PDF generation error:", err);
      if (showToast) showToast("Failed to generate PDF", "error");
    }
  };

  // Handle Delete Report
  const handleDelete = async (reportId, e) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this grade report from your history?")) {
      return;
    }

    setDeletingId(reportId);
    try {
      await deleteReport(user.uid, reportId);
      if (showToast) showToast("Report deleted from history");
    } catch (err) {
      console.error("Error deleting report:", err);
      if (showToast) showToast("Failed to delete report", "error");
    } finally {
      setDeletingId(null);
    }
  };

  // Handle Load Report into Main State
  const handleLoad = (report) => {
    if (onLoadReport) {
      onLoadReport(report);
      if (showToast) showToast(`Loaded "${report.title}" into the calculator!`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs transition-opacity animate-fadeIn">
      <div
        className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col transform transition-transform animate-slideLeft border-l border-gray-100"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-gray-100 bg-[#F8F9FE] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#004AC6]/10 flex items-center justify-center text-[#004AC6]">
              <MdOutlineHistoryEdu className="text-2xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                History Menu
                {reports.length > 0 && (
                  <span className="text-xs bg-[#004AC6] text-white font-semibold px-2 py-0.5 rounded-full">
                    {reports.length}
                  </span>
                )}
              </h2>
              <p className="text-xs text-gray-500">
                {user ? `Saved reports for ${user.displayName || user.email}` : "Sign in to save & view past reports"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            aria-label="Close"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Search Bar if reports exist */}
        {user && reports.length > 0 && (
          <div className="p-4 border-b border-gray-100 bg-white">
            <div className="relative flex items-center">
              <IoSearchOutline className="absolute left-3.5 text-gray-400 text-lg" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by semester, course, or date..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20 focus:border-[#004AC6]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-xs text-gray-400 hover:text-gray-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}
        {/* Firestore Permission Warning Banner */}
        {permissionError && (
          <div className="m-4 p-3.5 bg-amber-50 border border-amber-300 rounded-2xl text-xs text-amber-900 space-y-1.5 animate-fadeIn">
            <div className="font-bold flex items-center gap-1.5 text-amber-800">
              <IoAlertCircle className="text-base text-amber-600 shrink-0" />
              <span>Firestore Rules Blocking Access</span>
            </div>
            <p className="text-[11px] text-amber-700">
              Your Cloud Firestore database is active, but its security rules are blocking read/write.
              Go to <a href="https://console.firebase.google.com/project/grade-report-generator-a5928/firestore/rules" target="_blank" rel="noreferrer" className="underline font-semibold text-amber-900">Firebase Console &gt; Firestore &gt; Rules</a> and paste:
            </p>
            <pre className="bg-amber-100/70 p-2 rounded-lg text-[10px] font-mono overflow-x-auto text-amber-950">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`}
            </pre>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {!user ? (
            /* Logged Out State */
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#004AC6] flex items-center justify-center text-3xl">
                <FaGraduationCap />
              </div>
              <div className="max-w-xs">
                <h3 className="text-lg font-semibold text-gray-900">
                  Authentication Required
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Sign in or create an account with Firebase to store your semester grade reports and access them anytime.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  if (onOpenAuth) onOpenAuth();
                }}
                className="px-6 py-2.5 bg-[#004AC6] hover:bg-[#003da6] text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                Sign In / Sign Up
              </button>
            </div>
          ) : loading ? (
            /* Loading State */
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-3">
              <div className="w-8 h-8 border-3 border-[#004AC6] border-t-transparent rounded-full animate-spin" />
              <p className="text-sm">Fetching your grade history...</p>
            </div>
          ) : reports.length === 0 ? (
            /* Empty State */
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center text-3xl">
                <MdOutlineHistoryEdu />
              </div>
              <div className="max-w-xs">
                <h3 className="text-lg font-semibold text-gray-900">
                  No Saved Reports
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  You haven't saved any grade reports yet. Calculate your grades and click the <strong className="text-gray-700">"Save to History"</strong> button in the header!
                </p>
              </div>
            </div>
          ) : filteredReports.length === 0 ? (
            /* No Search Match */
            <div className="text-center py-12 text-gray-500">
              <p className="text-sm">No reports match "{searchQuery}"</p>
              <button
                onClick={() => setSearchQuery("")}
                className="text-xs text-[#004AC6] font-semibold mt-2 hover:underline"
              >
                Reset search
              </button>
            </div>
          ) : (
            /* Reports List */
            filteredReports.map((rep) => {
              const isExpanded = expandedId === rep.id;
              const isPass = rep.isPass;

              return (
                <div
                  key={rep.id}
                  className="border border-gray-200 rounded-2xl bg-white shadow-xs hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-gray-900 text-base">
                            {rep.title || "Semester Assessment"}
                          </h4>
                          <span
                            className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                              isPass
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {isPass ? "PASS" : "FAIL"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                          <IoCalendarOutline className="text-sm" />
                          <span>{rep.createdAtFormatted || "Saved Report"}</span>
                        </div>
                      </div>

                      {/* SGPA Box */}
                      <div className="text-right">
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                          SGPA
                        </div>
                        <div className="text-2xl font-black text-[#004AC6]">
                          {rep.sgpa}
                          <span className="text-xs font-normal text-gray-400 ml-1">
                            / 10
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Stats pills */}
                    <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-600">
                      <span className="bg-gray-100 px-2.5 py-1 rounded-lg font-medium">
                        {(rep.subjects || []).length} Subjects
                      </span>
                      <span className="bg-gray-100 px-2.5 py-1 rounded-lg font-medium">
                        {rep.totalCredits || 0} Total Credits
                      </span>
                      <span className="bg-gray-100 px-2.5 py-1 rounded-lg font-medium">
                        {rep.totalPoints || 0} Points
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => handleLoad(rep)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#004AC6] hover:bg-[#003da6] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                        title="Load this report into the editor"
                      >
                        <IoFolderOpenOutline className="text-sm" />
                        Load into Editor
                      </button>

                      <button
                        onClick={() => handleDownloadHistoryPDF(rep)}
                        className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                        title="Download PDF report"
                      >
                        <IoDownloadOutline className="text-sm" />
                        PDF
                      </button>

                      <button
                        onClick={(e) => handleDelete(rep.id, e)}
                        disabled={deletingId === rep.id}
                        className="flex items-center justify-center p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                        title="Delete report from history"
                      >
                        {deletingId === rep.id ? (
                          <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <IoTrashOutline className="text-base" />
                        )}
                      </button>

                      <button
                        onClick={() =>
                          setExpandedId(isExpanded ? null : rep.id)
                        }
                        className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
                        title={isExpanded ? "Collapse subjects" : "Expand subjects"}
                      >
                        {isExpanded ? (
                          <IoChevronUp className="text-base" />
                        ) : (
                          <IoChevronDown className="text-base" />
                        )}
                      </button>
                    </div>

                    {/* Accordion / Subject Breakdown */}
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                        <div className="text-xs font-semibold text-gray-700 mb-1">
                          Enrolled Subjects:
                        </div>
                        <div className="divide-y divide-gray-100 bg-gray-50 rounded-xl overflow-hidden border border-gray-200/60">
                          {(rep.subjects || []).map((sub, i) => (
                            <div
                              key={i}
                              className="px-3 py-2 flex items-center justify-between text-xs"
                            >
                              <span className="font-medium text-gray-800">
                                {sub.name}
                              </span>
                              <div className="flex items-center gap-3 text-gray-600">
                                <span>{sub.credits} credits</span>
                                <span className="font-bold text-[#004AC6] bg-blue-50 px-2 py-0.5 rounded">
                                  {sub.grade}
                                </span>
                                <span className="w-12 text-right">
                                  {sub.points} pts
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
