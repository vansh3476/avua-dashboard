import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-start gap-2.5 py-2 px-0 w-full rounded-[0.625rem] bg-white">
      <div className="flex justify-center items-center w-full">
        <div className="flex items-center gap-6">
          <button
            onClick={() =>
              onPageChange && onPageChange(Math.max(1, currentPage - 1))
            }
            disabled={currentPage === 1}
            className="disabled:opacity-50"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-6 h-6 text-black" />
          </button>

          <div className="flex justify-end items-start gap-8 h-[1.875rem]">
            {pages.map((page) => (
              <button
                key={page}
                onClick={() => onPageChange && onPageChange(page)}
                className="relative hover:!boder-none"
                aria-label={`Page ${page}`}
                aria-current={page === currentPage ? "page" : undefined}
              >
                {page === currentPage && (
                  <svg
                    width={30}
                    height={30}
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <circle cx={15} cy={15} r={15} fill="url(#paint0_linear)" />
                    <defs>
                      <linearGradient
                        id="paint0_linear"
                        x1="0"
                        y1="16.2295"
                        x2={30}
                        y2="16.2295"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#864EFF" />
                        <stop offset={1} stopColor="#502F99" />
                      </linearGradient>
                    </defs>
                  </svg>
                )}
                <span
                  className={`relative font-poppins text-lg  ${
                    page === currentPage ? "text-white" : "text-[#424242]"
                  }`}
                >
                  {page}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={() =>
              onPageChange &&
              onPageChange(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            className="disabled:opacity-50"
            aria-label="Next page"
          >
            <ChevronRight className="w-6 h-6 text-black" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
