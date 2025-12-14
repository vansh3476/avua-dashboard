import { SearchOutlined, DownOutlined } from "@ant-design/icons";

export default function SearchBar() {
  return (
    <div className="mb-2">
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 bg-white rounded-[34px] border border-custom-border shadow-[0_4px_19.1px_rgba(69,25,131,0.12)] p-4 sm:px-6 sm:py-5">
        <div className="flex-1 w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
          <div className="flex-1 w-full">
            <div className="flex flex-col gap-0.5">
              <label className="font-poppins text-[#2D2D2D] text-xs sm:text-sm font-semibold">
                Job title
              </label>
              <input
                type="text"
                placeholder="Search by Job Title"
                className="text-sm sm:text-base outline-none bg-transparent placeholder:text-text-body/40 w-full"
              />
            </div>
          </div>

          <div className="hidden sm:block w-px h-6 bg-gray-200" />

          <div className="flex-1 w-full flex items-end gap-2">
            <div className="flex-1 flex flex-col gap-0.5">
              <label className="font-poppins text-[#2D2D2D] text-xs sm:text-sm font-semibold">
                Location
              </label>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Search Location"
                  className="text-sm sm:text-base outline-none bg-transparent placeholder:text-text-body/40 w-[129px]"
                />
                <DownOutlined className="text-xs sm:text-sm" />
              </div>
            </div>
          </div>
        </div>

        <button className="w-12 h-12 rounded-full bg-gradient-to-r from-avua-light to-avua-medium flex items-center justify-center shrink-0">
          <SearchOutlined className="text-white text-lg" />
        </button>
      </div>
    </div>
  );
}
