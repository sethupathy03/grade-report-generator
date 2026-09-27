import React, { useState, useRef, useEffect } from "react";
import { GiGraduateCap } from "react-icons/gi";
import { MdOutlineHistoryEdu, MdLogout } from "react-icons/md";
import { IoPersonCircleOutline, IoChevronDown } from "react-icons/io5";
import { useAuth } from "../context/AuthContext";

function Navbar({ onOpenHistory, onOpenAuth, historyCount = 0 }) {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name, email) => {
    if (name) {
      const parts = name.trim().split(" ");
      if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      return name.slice(0, 2).toUpperCase();
    }
    if (email) return email.slice(0, 2).toUpperCase();
    return "ST";
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#004AC6] to-[#2563EB] flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <GiGraduateCap className="text-2xl" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-1.5">
                Grade Report <span className="text-[#004AC6]">Generator</span>
              </h1>
              <span className="text-[10px] text-gray-400 font-medium hidden sm:inline-block">
                Academic Performance & SGPA Calculator
              </span>
            </div>
          </div>

          {/* Right Action Menu */}
          <div className="flex items-center gap-3">
            {/* History Menu Button */}
            <button
              onClick={onOpenHistory}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-gray-700 hover:text-[#004AC6] hover:bg-blue-50 border border-gray-200 hover:border-blue-200 transition-all cursor-pointer relative shadow-xs"
              id="history-menu-btn"
            >
              <MdOutlineHistoryEdu className="text-lg text-[#004AC6]" />
              <span>History</span>
              {historyCount > 0 && (
                <span className="bg-[#004AC6] text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full min-w-4 text-center">
                  {historyCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Button */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-gray-100 border border-gray-200 transition-colors cursor-pointer"
                  id="user-profile-menu-btn"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#004AC6] to-[#4F46E5] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    {getInitials(user.displayName, user.email)}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 max-w-[120px] truncate hidden sm:inline-block">
                    {user.displayName || user.email.split("@")[0]}
                  </span>
                  <IoChevronDown className="text-xs text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-semibold text-gray-900 truncate">
                        {user.displayName || "Student"}
                      </p>
                      <p className="text-[11px] text-gray-400 truncate">
                        {user.email}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onOpenHistory();
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-gray-700 hover:bg-blue-50 hover:text-[#004AC6] flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <MdOutlineHistoryEdu className="text-base text-[#004AC6]" />
                      My Saved Reports
                    </button>

                    <div className="border-t border-gray-100 my-1" />

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <MdLogout className="text-base text-red-500" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#004AC6] hover:bg-[#003da6] text-white shadow-sm shadow-blue-500/20 transition-all cursor-pointer"
                id="sign-in-btn"
              >
                <IoPersonCircleOutline className="text-lg" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;