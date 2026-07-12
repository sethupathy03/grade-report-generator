import React from 'react';
import { GiGraduateCap } from "react-icons/gi";

function Navbar() {
  return (
    <>
        <div className='bg-[#F8F9FE] min-w-xl min-h-md shadow-md'>
            <div className='flex flex-row px-8 py-4 gap-2'>
                <div className='flex items-center'><GiGraduateCap className='text-[#004AC5] text-lg'/></div>
                <h1 className='text-[#004AC5] text-xl font-semibold'>Grade Report Generator</h1>
            </div>
        </div>
    </>
  )
}

export default Navbar