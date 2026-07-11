import { RiVerifiedBadgeFill, RiCloseCircleFill } from "react-icons/ri";

export default function ResultCard({ subjects }) {
  let credits = 0;
  let gradepoints = 0;
  for(let i=0;i<subjects.length;i++){
    credits += parseInt(subjects[i].credits) || 0;
    gradepoints += parseFloat(subjects[i].points) || 0;
  }
  let sgpa = credits > 0 ? (gradepoints / credits).toFixed(2) : "0";
  const isPass = parseFloat(sgpa) >= 4.00 && subjects.length > 0;
  return (
    // Changed w-xl to w-full and removed excessive p-10 to match the layout
    <div className="w-full rounded-3xl bg-[#0D4CC9] p-8 text-white shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-medium text-blue-200">SEMESTER GPA</h3>
          <div className="mt-2 flex items-baseline">
            <span className="text-5xl font-bold">{sgpa}</span>
            <span className="ml-1 text-xl text-blue-200">/ 10.00</span>
          </div>
        </div>

        <div className={`flex items-center gap-2 rounded-full px-4 py-1.5 shadow-md ${isPass ? 'bg-white' : 'bg-red-500'}`}>
          {isPass ? (
            <RiVerifiedBadgeFill className="text-lg text-[#0D4CC9]" />
          ) : (
            <RiCloseCircleFill className="text-lg text-white" />
          )}
          <span className={`text-sm font-bold ${isPass ? 'text-[#0D4CC9]' : 'text-white'}`}>
            {isPass ? "PASS" : "FAIL"}
          </span>
        </div>
      </div>

      <div className="my-6 h-px bg-blue-400/30" />

      {/* Statistics - Changed to grid-cols-2 with tighter spacing */}
      <div className="grid grid-cols-2 gap-y-6 gap-x-4">
        <div>
          <p className="text-sm text-blue-200">Total Subjects</p>
          <h4 className="mt-1 text-3xl font-semibold">{subjects.length}</h4>
        </div>
        <div>
          <p className="text-sm text-blue-200">Total Credits</p>
          <h4 className="mt-1 text-3xl font-semibold">{credits}</h4>
        </div>
        <div>
          <p className="text-sm text-blue-200">Grade Points Earned</p>
          <h4 className="mt-1 text-3xl font-semibold">{gradepoints.toFixed(2)}</h4>
        </div>
      </div>
    </div>
  );
}