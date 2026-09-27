import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import GradeScale from "./components/GradeScale";
import ResultCard from "./components/ResultCard";
import Subject from "./components/Subject";
import SubjectDetails from "./components/SubjectDetails";
import AuthModal from "./components/AuthModal";
import HistoryModal from "./components/HistoryModal";
import Toast from "./components/Toast";
import { useAuth } from "./context/AuthContext";
import { saveReport, subscribeUserReports } from "./firebase/historyService";

function App() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [reportTitle, setReportTitle] = useState("Semester Assessment Report");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [historyCount, setHistoryCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  }, []);

  // Listen to user's report history count in real-time
  useEffect(() => {
    if (!user) {
      setHistoryCount(0);
      return;
    }

    const unsubscribe = subscribeUserReports(
      user.uid,
      (reports) => {
        setHistoryCount(reports.length);
      },
      (err) => console.warn("Failed to subscribe to reports count", err)
    );

    return () => unsubscribe();
  }, [user]);

  const addSubject = (newSub) => {
    setSubjects((prev) => [...prev, newSub]);
    showToast(`Added "${newSub.name}" (${newSub.grade})`);
  };

  const deleteSubject = (index) => {
    const removed = subjects[index];
    setSubjects((prev) => prev.filter((_, i) => i !== index));
    if (removed) {
      showToast(`Removed "${removed.name}"`, "info");
    }
  };

  const clearReport = () => {
    if (subjects.length === 0) return;
    if (window.confirm("Are you sure you want to clear all current subjects?")) {
      setSubjects([]);
      setReportTitle("Semester Assessment Report");
      showToast("Cleared current report", "info");
    }
  };

  const loadReport = (rep) => {
    setSubjects(rep.subjects || []);
    setReportTitle(rep.title || "Semester Assessment Report");
  };

  // Calculations
  const totalCredits = subjects.reduce(
    (sum, s) => sum + (parseInt(s.credits) || 0),
    0
  );
  const totalPoints = subjects.reduce(
    (sum, s) => sum + (parseFloat(s.points) || 0),
    0
  );
  const sgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  const isPass = parseFloat(sgpa) >= 4.0 && subjects.length > 0;

  // Save report to Firebase History
  const handleSaveReport = async () => {
    if (!user) {
      showToast("Please sign in to save your report to history", "info");
      setIsAuthOpen(true);
      return false;
    }

    if (subjects.length === 0) {
      showToast("Please add at least one subject before saving", "error");
      return false;
    }

    setIsSaving(true);
    try {
      await saveReport(user.uid, {
        title: reportTitle.trim() || `Semester Report - ${new Date().toLocaleDateString()}`,
        semester: reportTitle.trim(),
        subjects,
        sgpa,
        totalCredits,
        totalPoints,
        isPass,
      });

      showToast("Grade report saved to your Firebase history!");
      return true;
    } catch (err) {
      console.error("Save report failed:", err);
      showToast(err.message || "Failed to save report to Firestore", "error");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FE] flex flex-col font-sans selection:bg-blue-100 selection:text-[#004AC6]">
      {/* Navigation Bar with History Menu & Auth */}
      <Navbar
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        historyCount={historyCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        <Header
          subjects={subjects}
          sgpa={sgpa}
          isPass={isPass}
          reportTitle={reportTitle}
          setReportTitle={setReportTitle}
          onSaveReport={handleSaveReport}
          onClearReport={clearReport}
          isSaving={isSaving}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 justify-center items-start">
            {/* Left Column: Result & Scale */}
            <div className="flex flex-col gap-6 w-full lg:w-[420px] xl:w-[460px] shrink-0">
              <ResultCard subjects={subjects} />
              <GradeScale />
            </div>

            {/* Right Column: Input Subject & Details Table */}
            <div className="flex flex-col gap-6 w-full flex-1 max-w-3xl">
              <Subject onAddSubject={addSubject} />
              <SubjectDetails
                subjects={subjects}
                onDeleteSubject={deleteSubject}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-gray-200/70 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Grade Report Generator. Backed by Firebase.</p>
          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="hover:text-[#004AC6] transition-colors cursor-pointer"
            >
              History Menu
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        onLoadReport={loadReport}
        onOpenAuth={() => setIsAuthOpen(true)}
        showToast={showToast}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default App;
