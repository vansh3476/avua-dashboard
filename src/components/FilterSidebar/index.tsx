import React from "react";
import FilterSection from "../FilterSection";
import FilterChip from "../FilterChip";

interface FilterSidebarProps {
  onClearAll?: () => void;
  onRefineSearch?: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  onClearAll,
  onRefineSearch,
}) => {
  const [keywords, setKeywords] = React.useState<string[]>([
    "Chemical",
    "Artificial Intelligence",
  ]);
  const [companies, setCompanies] = React.useState<string[]>([
    "Google",
    "Microsoft",
  ]);
  const [datePosted, setDatePosted] = React.useState<string>("All");
  const [jobType, setJobType] = React.useState<string>("Full time");
  const [employmentModel, setEmploymentModel] =
    React.useState<string>("On-site");
  return (
    <div className="flex flex-col items-start gap-3 w-[21.9375rem]">
      <div className="flex flex-col items-start gap-6 p-5 rounded-tl-[1.25rem] rounded-bl-[1.25rem] border-t border-b border-l border-[#eee]">
        <div className="flex justify-between items-center w-full">
          <h3 className="text-[#424242] font-poppins font-semibold leading-[148%]">
            Filter to match your needs
          </h3>
          <div
            onClick={onClearAll}
            className="text-[#e4b6b7] cursor-pointer font-poppins text-sm font-medium leading-[150%]"
          >
            clear all
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 w-full">
          <FilterSection title="Date Posted">
            <div className="flex flex-wrap gap-2.5 w-full">
              <FilterChip
                label="All"
                isSelected={datePosted === "All"}
                onClick={() => setDatePosted("All")}
              />
              <FilterChip
                label="Last month"
                isSelected={datePosted === "Last month"}
                onClick={() => setDatePosted("Last month")}
              />
              <FilterChip
                label="Last 24 hours"
                isSelected={datePosted === "Last 24 hours"}
                onClick={() => setDatePosted("Last 24 hours")}
              />
              <FilterChip
                label="Last week"
                isSelected={datePosted === "Last week"}
                onClick={() => setDatePosted("Last week")}
              />
            </div>
          </FilterSection>

          <div className="w-full h-px bg-[#d9d9d9]" />

          <FilterSection title="Job preference">
            <div className="flex items-start gap-2.5">
              <FilterChip
                label="Full time"
                isSelected={jobType === "Full time"}
                onClick={() => setJobType("Full time")}
              />
              <FilterChip
                label="Part time"
                isSelected={jobType === "Part time"}
                onClick={() => setJobType("Part time")}
              />
              <FilterChip
                label="Freelance"
                isSelected={jobType === "Freelance"}
                onClick={() => setJobType("Freelance")}
              />
            </div>
          </FilterSection>

          <div className="w-full h-px bg-[#d9d9d9]" />

          <FilterSection title="Employment Model">
            <div className="flex items-start gap-2.5">
              <FilterChip
                label="On-site"
                isSelected={employmentModel === "On-site"}
                onClick={() => setEmploymentModel("On-site")}
              />
              <FilterChip
                label="Remote"
                isSelected={employmentModel === "Remote"}
                onClick={() => setEmploymentModel("Remote")}
              />
              <FilterChip
                label="Hybrid"
                isSelected={employmentModel === "Hybrid"}
                onClick={() => setEmploymentModel("Hybrid")}
              />
            </div>
          </FilterSection>

          <div className="w-full h-px bg-[#d9d9d9]" />

          <FilterSection title="Keywords" collapsible>
            <input
              type="text"
              placeholder="Enter keywords"
              className="w-full py-3 px-4 rounded-[0.625rem] border border-[#d9d9d9] bg-[#f8f9fe]  font-poppins leading-[150%] focus:outline-none focus:border-[#502f99]"
            />
            <div className="flex items-start gap-2.5">
              {keywords.map((keyword) => (
                <FilterChip
                  key={keyword}
                  label={keyword}
                  isSelected
                  removable
                  onRemove={() => {
                    setKeywords((prev) => prev.filter((k) => k !== keyword));
                  }}
                />
              ))}
            </div>
          </FilterSection>

          <div className="w-full h-px bg-[#d9d9d9]" />

          <FilterSection title="Companies" collapsible>
            <input
              type="text"
              placeholder="Enter keywords"
              className="w-full py-3 px-4 rounded-[0.625rem] border border-[#d9d9d9] bg-[#f8f9fe]  font-poppins leading-[150%] focus:outline-none focus:border-[#502f99]"
            />
            <div className="flex items-start gap-2.5">
              {companies.map((company) => (
                <FilterChip
                  key={company}
                  label={company}
                  isSelected
                  removable
                  onRemove={() => {
                    setCompanies((prev) => prev.filter((c) => c !== company));
                  }}
                />
              ))}
            </div>
          </FilterSection>
        </div>

        <button
          onClick={onRefineSearch}
          className="flex font-poppins justify-center items-center gap-2.5 self-stretch pl-[3.125rem] pr-[3.125rem] p-5 h-[3.6875rem] rounded-[0.625rem]  bg-gradient-to-r from-[#6B3BAB] to-[#2B1845] py-[10px] px-[20px] rounded-full text-white "
        >
          Refine search
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
