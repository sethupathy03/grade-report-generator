import React from "react";

function SubjectDetails({ subjects }) {
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Subject Details
      </h2>

      {/* Use gap-y-4 for vertical space between rows */}
      <div className="flex flex-col gap-y-4">
        {/* Each row uses a grid to ensure columns align perfectly */}
        <div className="p-4 bg-[#F0F2FE] border-2 border-[#E0E2EC] rounded-lg grid grid-cols-4 text-center items-center">
          <span className="text-left font-semibold">Subject</span>
          <span className="font-semibold">Credits</span>
          <span className="font-semibold">Grade</span>
          <span className="font-semibold">Grade Point</span>
        </div>
        {subjects.map((s) => {
            return (
                <div className="p-4 bg-[#F0F2FE] border-2 border-[#E0E2EC] rounded-lg grid grid-cols-4 text-center items-center">
                    <span className="text-left font-medium uppercase">{s.name}</span>
                    <span>{s.credits}</span>
                    <span>{s.grade}</span>
                    <span>{s.points}</span>
                </div>
            );
        })}
      </div>
    </div>
  );
}

export default SubjectDetails;
