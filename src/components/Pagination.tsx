import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const PaginationDummy: React.FC = () => {
  const page =1; // dummy current page
  const totalPages = 10; // dummy total pages
  const pageSize = 20; // dummy page size
  const pageSizeOptions = [10, 20, 50]; // dummy options

  // Static page numbers (mimic logic but frozen for demo)
  const getPageNumbers = () => {
    return [1, "...", 2, 3, "...", 10];
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center mt-6 p-2">
      {/* Page info */}
      <div className="text-xs sm:text-sm text-gray-600">
        Page <span className="font-semibold">{page}</span> of{" "}
        <span className="font-semibold">{totalPages}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        {/* Prev (arrow) */}
        <button
          disabled
          className="p-1.5 sm:p-2 rounded bg-gray-200 text-gray-400 cursor-not-allowed"
        >
          <FaChevronLeft size={16} />
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-[200px] sm:max-w-none scrollbar-hide">
          {getPageNumbers().map((p, idx) =>
            typeof p === "number" ? (
              <button
                key={idx}
                className={`px-2 py-1 sm:px-3 sm:py-1 rounded text-xs sm:text-sm font-medium transition ${
                  page === p
                    ? "bg-[#004175] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {p}
              </button>
            ) : (
              <span
                key={idx}
                className="px-2 text-gray-400 text-xs sm:text-sm"
              >
                {p}
              </span>
            )
          )}
        </div>

        {/* Next (arrow) */}
        <button
          // disabled
          className="p-1.5 sm:p-2 bg-[#004175] rounded text-white hover:bg-[#005999]"
        >
          <FaChevronRight size={16} />
        </button>

        {/* Page size selector (disabled) */}
        <select
          value={pageSize}
          // disabled
          className="px-2 py-1 sm:px-3 sm:py-1.5 border border-gray-300 rounded-lg text-xs sm:text-sm bg-gray-100 text-gray-500"
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default PaginationDummy;
