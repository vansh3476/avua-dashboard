import atsAdImage from "../../assets/atsAdImage.png";
import SearchBar from "../SearchBar";

export default function HeroSection() {
  return (
    <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-10 mb-10">
      <div className="flex-1 w-full lg:max-w-[782px]">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[117%] mb-2 bg-gradient-to-r from-avua-primary to-avua-dark bg-clip-text text-transparent">
            Discover Your Next Career Move
          </h1>
          <p className="font-poppins text-[#051F24] text-sm sm:text-base">
            Explore new opportunities, updated daily
          </p>
        </div>

        <SearchBar />

        <p className="font-poppins italic text-text-placeholder text-xs sm:text-[13px] font-light ml-[49%]">
          Most openings are based in the US.
        </p>
      </div>

      <img
        src={atsAdImage}
        alt="Resume Score"
        className="w-[338px] h-[244px] rounded-xl cursor-pointer hover:scale-105 transition-transform overflow-hidden shrink-0 hidden lg:block"
      />
    </div>
  );
}
