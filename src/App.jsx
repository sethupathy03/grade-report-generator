import { useState } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import GradeScale from "./components/GradeScale";
import ResultCard from "./components/ResultCard";
import Subject from "./components/Subject";
import SubjectDetails from "./components/SubjectDetails";

function App() {
  const [subjects, setSubjects] = useState([]);
  const addSubject = (newSub) => {
    setSubjects([...subjects, newSub]);
  };
  const totalCredits = subjects.reduce((sum, s) => sum + (parseInt(s.credits) || 0), 0);
  const totalPoints = subjects.reduce((sum, s) => sum + (parseFloat(s.points) || 0), 0);
  const sgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  const isPass = parseFloat(sgpa) >= 4.00 && subjects.length > 0;
  return (
    <>
      <Navbar />
      <Header subjects={subjects} sgpa={sgpa} isPass={isPass} />
      <div className="flex flex-row gap-3 px-4 py-2 justify-around">
        {/* Left Column */}
        <div className="flex flex-col gap-6 py-3 w-[500px]">
          <ResultCard subjects={subjects} />
          <GradeScale />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6 py-3 w-[700px]">
          <Subject onAddSubject={addSubject}/>
          <SubjectDetails subjects={subjects}/>
        </div>
      </div>
    </>
  );
}

export default App;
