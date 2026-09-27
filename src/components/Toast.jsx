import React from "react";
import { IoCheckmarkCircle, IoAlertCircle, IoInformationCircle } from "react-icons/io5";

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const { message, type = "success" } = toast;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-gray-900/95 text-white rounded-2xl shadow-xl backdrop-blur-md border border-gray-800 animate-slideUp">
      {type === "success" && (
        <IoCheckmarkCircle className="text-emerald-400 text-xl shrink-0" />
      )}
      {type === "error" && (
        <IoAlertCircle className="text-rose-400 text-xl shrink-0" />
      )}
      {type === "info" && (
        <IoInformationCircle className="text-blue-400 text-xl shrink-0" />
      )}
      <span className="text-xs sm:text-sm font-medium pr-2">{message}</span>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-white text-xs ml-auto cursor-pointer"
      >
        ✕
      </button>
    </div>
  );
}
