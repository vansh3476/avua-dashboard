import React from "react";
import { X } from "lucide-react";

interface FilterChipProps {
  label: string;
  isSelected?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
}

const FilterChip: React.FC<FilterChipProps> = ({
  label,
  isSelected = false,
  removable = false,
  onClick,
  onRemove,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center cursor-pointer hover:bg-[#f7f3ff] py-3 px-${
        removable ? "3" : "4"
      } ${removable ? "p-2" : ""} h-[2.375rem] rounded-[0.625rem] ${
        isSelected
          ? "bg-[#f7f3ff]  border-[#502f99]/[.8] border border-[#e9e2e2]"
          : "bg-[#f6f8fe]"
      }`}
    >
      <span
        className={`font-poppins text-sm leading-[150%] ${
          isSelected ? "text-[#451983] font-medium" : "text-[#424242]"
        }`}
      >
        {label}
      </span>
      {removable && onRemove && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1 cursor-pointer rounded-full"
          aria-label={`Remove ${label}`}
        >
          <X className="w-5 h-5 text-[#451983]" strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
};

export default FilterChip;
