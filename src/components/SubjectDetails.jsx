import React from "react";
import { IoTrashOutline } from "react-icons/io5";
import { MdOutlineSubject } from "react-icons/md";

function SubjectDetails({ subjects, onDeleteSubject }) {
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          <span>Subject Details</span>
          {subjects.length > 0 && (
            <span className="text-xs bg-blue-100 text-[#004AC6] font-bold px-2 py-0.5 rounded-full">
              {subjects.length}
            </span>
          )}
        </h2>
      </div>

      {subjects.length === 0 ? (
        <div className="py-8 px-4 text-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
          <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 text-[#004AC6] flex items-center justify-center text-xl mb-2">
            <MdOutlineSubject />
          </div>
          <p className="text-sm font-medium text-gray-700">No subjects added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Add your subjects and grades above to compute your SGPA and build your report.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-y-3">
          {/* Header Row */}
          <div className="px-4 py-3 bg-[#F0F2FE] border border-[#E0E2EC] rounded-xl grid grid-cols-12 text-center items-center text-xs font-bold text-gray-700">
            <span className="col-span-5 text-left pl-1">SUBJECT</span>
            <span className="col-span-2">CREDITS</span>
            <span className="col-span-2">GRADE</span>
            <span className="col-span-2">POINTS</span>
            <span className="col-span-1 text-right pr-1"></span>
          </div>

          {/* Subject Rows */}
          {subjects.map((s, index) => {
            return (
              <div
                key={`${s.name}-${index}`}
                className="px-4 py-3 bg-white hover:bg-slate-50 border border-gray-200 rounded-xl grid grid-cols-12 text-center items-center text-sm transition-colors shadow-2xs group"
              >
                <span className="col-span-5 text-left font-semibold text-gray-800 truncate pr-2">
                  {s.name}
                </span>
                <span className="col-span-2 text-gray-600 font-medium">
                  {s.credits}
                </span>
                <span className="col-span-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-md font-bold text-xs bg-blue-50 text-[#004AC6]">
                    {s.grade}
                  </span>
                </span>
                <span className="col-span-2 font-semibold text-gray-700">
                  {s.points}
                </span>
                <span className="col-span-1 text-right">
                  {onDeleteSubject && (
                    <button
                      onClick={() => onDeleteSubject(index)}
                      className="p-1 text-gray-300 hover:text-red-600 transition-colors rounded hover:bg-red-50 cursor-pointer"
                      title="Remove subject"
                    >
                      <IoTrashOutline className="text-base" />
                    </button>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SubjectDetails;
