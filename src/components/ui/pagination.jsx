import React from "react";

export function Pagination({ children, className = "" }) {
  return <div className={`flex justify-center ${className}`}>{children}</div>;
}

export function PaginationContent({ children }) {
  return <div className="flex items-center space-x-2">{children}</div>;
}

export function PaginationItem({ children }) {
  return <div>{children}</div>;
}

export function PaginationPrevious({ onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600 transition ${className}`}
    >
      Previous
    </button>
  );
}

export function PaginationNext({ onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600 transition ${className}`}
    >
      Next
    </button>
  );
}
