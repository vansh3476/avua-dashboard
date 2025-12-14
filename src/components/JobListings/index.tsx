import React, { useState } from "react";
import JobCard from "../JobCard";
import Pagination from "../Pagination";
import FilterSidebar from "../FilterSidebar";
import { jobs } from "../../lib/constants";

const JobListings: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="flex flex-col items-start gap-2.5">
      <div className="flex items-start gap-10">
        <div className="flex flex-col items-start gap-3 w-[857px]">
          <p className="text-[#7e7e7e] font-poppins leading-[160%]">
            Showing results (921) for Product Designer at Manchester
          </p>

          <div className="flex flex-col items-start gap-3 w-full">
            {jobs.map((job, index) => (
              <JobCard key={index} {...job} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={12}
            onPageChange={setCurrentPage}
          />
        </div>

        <FilterSidebar
          onClearAll={() => console.log("Clear all filters")}
          onRefineSearch={() => console.log("Refine search")}
        />
      </div>
    </div>
  );
};

export default JobListings;
