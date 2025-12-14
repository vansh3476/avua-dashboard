import { Button } from "antd";
import star from "../../assets/star.png";
import SectorList from "../SectorList";

function SignUpIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.7735 4.22717H8.47046M13.7735 4.22717L13.7732 9.53047M13.7735 4.22717L4.22754 13.7731"
        stroke="url(#paint0_linear_1_1138)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1_1138"
          x1="4.22754"
          y1="9.00014"
          x2="13.7735"
          y2="9.00014"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#864EFF" />
          <stop offset={1} stopColor="#502F99" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function AboutSection() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-20 py-10 lg:py-20 !pt-0">
      <div className="rounded-[20px] border border-black/[0.08] overflow-hidden">
        <div className="bg-[#FBF5F7] p-6 sm:p-8 lg:p-12">
          <h2 className="font-poppins text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6">
            About avua
          </h2>

          <p className="font-poppins text-sm sm:text-base text-text-body mb-6 sm:mb-8 leading-relaxed">
            avua is an AI-powered hiring platform connecting talented
            professionals with over{" "}
            <span className="font-semibold">
              1 million active job opportunities worldwide
            </span>
            . Our mission is to transform the hiring experience by addressing
            the challenges of the global hiring landscape—making it faster,
            smarter, and more personalized for both candidates and employers. We
            specialize in six key sectors
          </p>

          <SectorList />

          <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <img src={star} alt="Star" className="w-10 h-10" />
            <div className="flex-1">
              <p className="text-sm font-poppins sm:text-base text-text-body leading-relaxed">
                With avua, you'll receive{" "}
                <span className="font-semibold">
                  personalized job recommendations tailored to your skills,
                  experience, and career goals
                </span>
                , helping you find the right opportunity faster. Register today
                and take the next step in your career journey with avua!
              </p>
            </div>
          </div>

          <Button
            type="text"
            className="
              mt-4 sm:mt-6 flex items-center gap-2 pt-[0.9375rem] pb-[0.9375rem] px-8
              rounded-[0.875rem] bg-[#e9e1fd] hover:bg-[#e9e1fd] active:bg-[#e9e1fd]
              focus:bg-[#e9e1fd] shadow-none focus:!border-none h-[50px]
              focus:outline-none !border-none text-center
            "
          >
            <div className="flex gap-[8px]">
              <span className="font-poppins text-sm font-semibold leading-[1.1875rem] text-[#864eff]">
                Sign Up to avua Today
              </span>
              <SignUpIcon />
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}
