import type { JobType } from "../../types/jobs";
import FilterSidebar from "../FilterSidebar";
import JobCard from "../JobCard";
import Pagination from "../Pagination";

export default function JobListingsSection({ jobs }: { jobs: Array<JobType> }) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 bg-white pl-8 pt-5 pb-2 pr-3 rounded-[10px] lg:gap-10">
      <div className="flex-1 w-full">
        <div className="mb-3">
          <p className="text-sm sm:text-base">
            <span className="font-poppins font-medium text-[16px] leading-[160%] flex items-center">
              Showing results (921)
              <span className="text-[#7E7E7E] ml-1 font-normal">
                for Product Designer at Manchester
              </span>
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2.3fr_1fr] gap-6 lg:gap-[40px]">
          <div className="space-y-3 mb-6">
            {jobs.map((job, index) => (
              <JobCard key={index} {...job} />
            ))}
            <Pagination currentPage={1} totalPages={5} />
          </div>
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
