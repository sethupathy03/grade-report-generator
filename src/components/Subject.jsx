import React, { useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import { BiBarChartSquare } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";

function Subject({ onAddSubject }) {
    const [subject, setSubject] = useState({ name:"" , credits:"", grade:"" });
    const [points,setPoints] = useState(0.00);
    function calculatePoints(credits,grade){
        const gradeMap = {"O":10,"A+" : 9,"A" : 8,"B+" : 7,"B" : 6};
        const val = (gradeMap[grade] || 0.00) * (credits || 0.00);
        setPoints(val.toFixed(2));
    }
    function addHandle(){
        if(!subject.name || !subject.credits || subject.grade == 'Select Grade'){
            alert('All fields are required');
            return;
        }
        onAddSubject({...subject,points});
        setSubject({ name:"" , credits:"", grade:"Select Grade" });
        setPoints(0.00);
    }
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-gray-100 shadow-lg p-6">
      {/* Header */}
      <div className="flex flex-row items-center gap-2 mb-4">
        <IoAddCircleOutline className="text-[#2563EB] text-3xl" />
        <span className="text-[#2563EB] text-2xl font-semibold">
          Add New Subject
        </span>
      </div>

      {/* Subject Name Field */}
      <div className="flex flex-col gap-2 mb-4">
        <label className="font-medium text-gray-700">Subject Name</label>
        <input
          value={subject.name}
          onChange={(e) => setSubject({...subject,name:e.target.value})}
          type="text"
          className="px-4 border-2 rounded-lg border-[#E0E2EC] py-2.5 outline-none w-full bg-[#F8F9FE]"
          placeholder="e.g. Advanced Mathematics"
        />
      </div>

      {/* Credits & Grade Fields */}
      <div className="flex gap-4 mb-6">
        {/* Credits Input */}
        <div className="flex flex-1 flex-col gap-2">
          <label className="font-medium text-[#4B5563]">Credits</label>
          <input
            value={subject.credits}
            onChange={(e) => {
                setSubject({...subject,credits:e.target.value})
                calculatePoints(e.target.value,subject.grade)
                }
            }
            className="px-4 border-2 rounded-lg border-[#E0E2EC] py-2.5 outline-none w-full bg-[#F8F9FE]"
            placeholder="4"
            type="number"
          />
        </div>

        {/* Grade Select */}
        <div className="flex flex-1 flex-col gap-2">
          <label className="font-medium text-[#4B5563]">Grade</label>
          <select
            value={subject.grade}
            onChange={(e) => {
                setSubject({...subject,grade:e.target.value})
                calculatePoints(subject.credits,e.target.value)
                }
            } 
            className="w-full rounded-lg border-2 border-[#E0E2EC] bg-[#F8F9FE] px-4 py-3 outline-none text-[#4B5563]">
            <option>Select Grade</option>
            <option>O</option>
            <option>A+</option>
            <option>A</option>
            <option>B+</option>
            <option>B</option>
          </select>
        </div>
      </div>

      {/* Calculated Grade Points */}
      <div className="flex flex-row items-center justify-between px-4 py-3 mb-6 border-2 border-dashed border-[#E0E2EC] rounded-lg">
        <div className="flex flex-row items-center gap-2 text-gray-700">
          <BiBarChartSquare className="text-xl text-[#6D28D9]" />
          <span className="font-medium">Calculated Grade Points</span>
        </div>
        <div className="px-2">
          <p className="font-semibold text-xl text-[#6D28D9]">{points}</p>
        </div>
      </div>

      {/* Add Subject Button */}
      <button onClick={addHandle} className="text-white cursor-pointer w-full justify-center px-4 py-3 flex flex-row items-center gap-2 bg-[#2563EB] rounded-lg font-medium">
        <IoMdAdd />
        Add Subject
      </button>
    </div>
  );
}

export default Subject;
