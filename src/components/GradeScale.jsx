const grades = [
  {
    grade: "O",
    title: "Outstanding",
    points: "10 Points",
    color: "bg-blue-700",
  },
  {
    grade: "A+",
    title: "Excellent",
    points: "09 Points",
    color: "bg-violet-600",
  },
  {
    grade: "A",
    title: "Very Good",
    points: "08 Points",
    color: "bg-blue-500",
  },
  {
    grade: "B+",
    title: "Good",
    points: "07 Points",
    color: "bg-sky-500",
  },
  {
    grade: "B",
    title: "Above Average",
    points: "06 Points",
    color: "bg-cyan-500",
  },
  {
    grade: "C",
    title: "Average",
    points: "05 Points",
    color: "bg-green-500",
  },
  {
    grade: "U",
    title: "Fail",
    points: "00 Points",
    color: "bg-red-500",
  }
];

export default function GradeScale() {
  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold text-gray-900">
        Grade Scale Reference
      </h2>

      <div className="space-y-5">
        {grades.map((item) => (
          <div
            key={item.grade}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color} text-sm font-bold text-white`}
              >
                {item.grade}
              </div>

              <p className="text-gray-700 font-medium">
                {item.title}
              </p>
            </div>

            <p className="text-sm font-semibold text-gray-500">
              {item.points}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}