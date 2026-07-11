import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { jsPDF } from "jspdf"; // Change to named import
import autoTable from "jspdf-autotable";

function Header({ subjects, sgpa, isPass }) {
  function downloadPDF(subjects, sgpa, isPass) {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(16);
  doc.text("Semester Assessment Report", 14, 15);

  // Table Structure
  const columns = ["Course Name", "Credits", "Grade", "Grade Point"];
  const rows = subjects.map((s) => [s.name, s.credits, s.grade, s.points]);

  autoTable(doc, {
    head: [columns],
    body: rows,
    startY: 25,
    theme: 'grid', // 'grid' mimics the lines in your screenshot
    headStyles: { fillColor: [41, 128, 185] },
  });

  // Footer / Summary section
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(12);
  doc.text(`Total Credits Earned: ${subjects.reduce((a, b) => a + parseInt(b.credits), 0)}`, 14, finalY);
  doc.text(`SGPA: ${sgpa}`, 100, finalY);
  doc.text(`Result Status: ${isPass ? "Pass" : "Fail"}`, 14, finalY + 10);

  doc.save("Semester_Report.pdf");
}
  return (
    <>
      <div className="flex flex-row justify-between p-12">
        <h2 className="font-semibold text-2xl">Grade Report Generator</h2>
        <div>
          <button
            onClick={() => downloadPDF(subjects, sgpa, isPass)}
            className="cursor-pointer flex flex-row p-2 gap-2 text-sm text-white rounded-lg bg-[#004AC6]"
          >
            <MdOutlineFileDownload className="text-xl" />
            Download Grade Report (PDF)
          </button>
        </div>
      </div>
    </>
  );
}

export default Header;
