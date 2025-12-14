import React, { useState } from "react";
import { ChevronUp } from "lucide-react";

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  title,
  children,
  collapsible = false,
  defaultExpanded = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="flex w-full flex-col items-start gap-3">
      {collapsible ? (
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex justify-between items-start w-full focus:!border-none bg-transparent cursor-pointer"
        >
          <h3 className="text-[#1b1b1b] font-poppins text-lg leading-[150%] opacity-80">
            {title}
          </h3>
          <ChevronUp
            className={`w-6 h-6 text-[#1b1b1b] transition-transform ${
              isExpanded ? "" : "rotate-180"
            }`}
          />
        </div>
      ) : (
        <h3 className="text-[#1b1b1b] font-poppins text-lg leading-[150%]">
          {title}
        </h3>
      )}
      {isExpanded && (
        <div className="flex flex-col items-start gap-2.5 w-full">
          {children}
        </div>
      )}
    </div>
  );
};

export default FilterSection;
