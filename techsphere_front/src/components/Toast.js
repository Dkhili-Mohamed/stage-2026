import React, { useEffect } from "react";

const styles = {
  success: { bg: "bg-green-500",       icon: "fa-check-circle" },
  error:   { bg: "bg-red-500",         icon: "fa-times-circle" },
  info:    { bg: "bg-lightBlue-500",   icon: "fa-info-circle" },
};

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line

  const { bg, icon } = styles[type] || styles.success;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl text-white ${bg}`}
      style={{ animation: "toastIn .3s cubic-bezier(.21,1.02,.73,1) forwards" }}
    >
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <i className={`fas ${icon} text-lg`}></i>
      <span className="font-semibold text-sm">{message}</span>
      <button onClick={onClose} className="ml-1 opacity-60 hover:opacity-100 transition-opacity">
        <i className="fas fa-times text-xs"></i>
      </button>
    </div>
  );
}
