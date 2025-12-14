import companyLogo from "../../assets/companyLogo.png";
import Location from "../../assets/location.svg";
import clock from "../../assets/clock.png";
import hybrid from "../../assets/hybrid.png";
import companyType from "../../assets/companyType.png";
import descriptionIcon from "../../assets/description.png";
import { Button } from "antd";
import type { JobType } from "../../types/jobs";

export default function JobCard({
  title,
  company,
  location,
  type,
  model,
  sector,
  description,
}: JobType) {
  return (
    <div className="border border-black/[0.06] rounded-xl shadow-[0_3.214px_15.509px_rgba(0,0,0,0.08)] p-4 sm:p-6 bg-white">
      <div className="flex flex-col sm:flex-row items-start justify-between mb-4 gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] rounded-xl bg-gradient-to-br from-avua-light to-avua-medium flex items-center justify-center shrink-0">
            <img src={companyLogo} className="text-white text-lg sm:text-xl" />
          </div>

          <div className="flex flex-col gap-[0.1rem]">
            <h3 className="text-avua-secondary text-lg sm:text-xl font-semibold leading-tight">
              {title}
            </h3>
            <p className="text-text-secondary text-sm font-semibold">
              {company}
            </p>
          </div>
        </div>

        <span className="text-[#00b67a] font-poppins text-xs font-medium leading-[150%]">
          Posted in last 24 hours
        </span>
      </div>

      <div className="flex justify-between border-b pb-3  mb-3 border-gray-100">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-2">
            <img src={Location} className="w-4 h-4 sm:w-8 sm:h-8" />
            <span className="font-poppins text-text-secondary text-xs sm:text-sm font-medium">
              {location}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <img src={clock} className="w-4 h-4 sm:w-8 sm:h-8" />

            <span className="font-poppins text-text-secondary text-xs sm:text-sm font-medium">
              {type}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <img src={hybrid} className="w-4 h-4 sm:w-8 sm:h-8" />
            <span className="font-poppins text-text-secondary text-xs sm:text-sm font-medium">
              {model}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <img src={companyType} className="w-4 h-4 sm:w-8 sm:h-8" />
            <span className="font-poppins text-text-secondary text-xs sm:text-sm font-medium">
              {sector}
            </span>
          </div>
        </div>
        <Button className="flex font-poppins justify-center items-center gap-1 py-1 px-6 rounded-[0.625rem] bg-[#efe3ff] !border-none text-[#502f99] text-center text-sm font-medium leading-[150%] hover:!bg-[#efe3ff] hover:!text-[#502f99] focus:outline-none focus:ring-0">
          View job
        </Button>
      </div>

      <div className="flex items-start gap-2.5">
        <img src={descriptionIcon} className="w-3 h-3 mt-1 sm:w-6 sm:h-6" />
        <p className="font-poppins text-text-secondary text-xs sm:text-sm leading-[150%] flex-1">
          {description}
        </p>
      </div>
    </div>
  );
}
