import React, { useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import { BiBarChartSquare } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";

const GRADE_MAP = {
  "O": 10,
  "A+": 9,
  "A": 8,
  "B+": 7,
  "B": 6,
  "C": 5,
  "U": 0,
};

function Subject({ onAddSubject }) {
  const [subject, setSubject] = useState({ name: "", credits: "", grade: "" });
  const [points, setPoints] = useState("0.00");
  const [error, setError] = useState("");

  function calculatePoints(credits, grade) {
    const gradePoint = GRADE_MAP[grade] ?? 0;
    const credNum = parseFloat(credits) || 0;
    const val = gradePoint * credNum;
    setPoints(val.toFixed(2));
  }

  function handleCreditsChange(val) {
    setSubject((prev) => ({ ...prev, credits: val }));
    calculatePoints(val, subject.grade);
    if (error) setError("");
  }

  function handleGradeChange(val) {
    setSubject((prev) => ({ ...prev, grade: val }));
    calculatePoints(subject.credits, val);
    if (error) setError("");
  }

  function addHandle(e) {
    if (e) e.preventDefault();
    if (!subject.name.trim()) {
      setError("Please enter a subject name.");
      return;
    }
    if (!subject.credits || parseFloat(subject.credits) <= 0) {
      setError("Please enter valid credit hours (e.g. 3 or 4).");
      return;
    }
    if (!subject.grade || subject.grade === "Select Grade") {
      setError("Please select a grade.");
      return;
    }

    onAddSubject({
      name: subject.name.trim(),
      credits: subject.credits,
      grade: subject.grade,
      points,
    });

    setSubject({ name: "", credits: "", grade: "" });
    setPoints("0.00");
    setError("");
  }

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-gray-100 bg-white shadow-lg p-6">
      {/* Header */}
      <div className="flex flex-row items-center gap-2 mb-4">
        <IoAddCircleOutline className="text-[#2563EB] text-3xl" />
        <span className="text-[#2563EB] text-2xl font-semibold">
          Add New Subject
        </span>
      </div>

      {error && (
        <div className="mb-4 p-2.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={addHandle}>
        {/* Subject Name Field */}
        <div className="flex flex-col gap-2 mb-4">
          <label className="font-medium text-gray-700 text-sm">
            Subject Name
          </label>
          <input
            value={subject.name}
            onChange={(e) => {
              setSubject({ ...subject, name: e.target.value });
              if (error) setError("");
            }}
            type="text"
            className="px-4 border-2 rounded-lg border-[#E0E2EC] py-2.5 outline-none w-full bg-[#F8F9FE] focus:bg-white focus:border-[#2563EB] transition-colors"
            placeholder="e.g. Advanced Mathematics"
          />
        </div>

        {/* Credits & Grade Fields */}
        <div className="flex gap-4 mb-6">
          {/* Credits Input */}
          <div className="flex flex-1 flex-col gap-2">
            <label className="font-medium text-[#4B5563] text-sm">Credits</label>
            <input
              value={subject.credits}
              onChange={(e) => handleCreditsChange(e.target.value)}
              className="px-4 border-2 rounded-lg border-[#E0E2EC] py-2.5 outline-none w-full bg-[#F8F9FE] focus:bg-white focus:border-[#2563EB] transition-colors"
              placeholder="e.g. 4"
              type="number"
              min="1"
              max="20"
            />
          </div>

          {/* Grade Select */}
          <div className="flex flex-1 flex-col gap-2">
            <label className="font-medium text-[#4B5563] text-sm">Grade</label>
            <select
              value={subject.grade}
              onChange={(e) => handleGradeChange(e.target.value)}
              className="w-full rounded-lg border-2 border-[#E0E2EC] bg-[#F8F9FE] px-4 py-2.5 outline-none text-[#4B5563] focus:bg-white focus:border-[#2563EB] transition-colors"
            >
              <option value="">Select Grade</option>
              <option value="O">O (Outstanding - 10)</option>
              <option value="A+">A+ (Excellent - 9)</option>
              <option value="A">A (Very Good - 8)</option>
              <option value="B+">B+ (Good - 7)</option>
              <option value="B">B (Above Average - 6)</option>
              <option value="C">C (Average - 5)</option>
              <option value="U">U (Fail - 0)</option>
            </select>
          </div>
        </div>

        {/* Calculated Grade Points */}
        <div className="flex flex-row items-center justify-between px-4 py-3 mb-6 border-2 border-dashed border-[#E0E2EC] rounded-lg bg-gray-50/50">
          <div className="flex flex-row items-center gap-2 text-gray-700">
            <BiBarChartSquare className="text-xl text-[#6D28D9]" />
            <span className="font-medium text-sm">Calculated Grade Points</span>
          </div>
          <div className="px-2">
            <p className="font-semibold text-xl text-[#6D28D9]">{points}</p>
          </div>
        </div>

        {/* Add Subject Button */}
        <button
          type="submit"
          className="text-white cursor-pointer w-full justify-center px-4 py-3 flex flex-row items-center gap-2 bg-[#2563EB] hover:bg-blue-700 rounded-lg font-medium shadow-md shadow-blue-500/20 transition-all text-sm"
        >
          <IoMdAdd className="text-lg" />
          Add Subject
        </button>
      </form>
    </div>
  );
}

export default Subject;
