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
              <FilterChip label="All" isSelected />
              <FilterChip label="Last month" />
              <FilterChip label="Last 24 hours" />
              <FilterChip label="Last week" />
            </div>
          </FilterSection>

          <div className="w-full h-px bg-[#d9d9d9]" />

          <FilterSection title="Job preference">
            <div className="flex items-start gap-2.5">
              <FilterChip label="Full time" isSelected />
              <FilterChip label="Part time" />
              <FilterChip label="Freelance" />
            </div>
          </FilterSection>

          <div className="w-full h-px bg-[#d9d9d9]" />

          <FilterSection title="Employment Model">
            <div className="flex items-start gap-2.5">
              <FilterChip label="On-site" isSelected />
              <FilterChip label="Remote" />
              <FilterChip label="Hybrid" />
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
              <FilterChip
                label="Chemical"
                isSelected
                removable
                onRemove={() => {}}
              />
              <FilterChip
                label="Artificial Intelligence"
                isSelected
                removable
                onRemove={() => {}}
              />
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
              <FilterChip
                label="Google"
                isSelected
                removable
                onRemove={() => {}}
              />
              <FilterChip
                label="Microsoft"
                isSelected
                removable
                onRemove={() => {}}
              />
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
