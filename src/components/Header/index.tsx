import { Button } from "antd";
import avuaLogo from "../../assets/avuaLogo.png";

export default function Header() {
  return (
    <>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-20 pt-4 lg:pt-[29px]">
        <div className="flex items-center justify-between h-[79px] bg-white/95 backdrop-blur-sm rounded-[44px] shadow-[0_1.773px_4.434px_rgba(0,0,0,0.10),0_7.98px_7.98px_rgba(0,0,0,0.09),0_16.848px_10.641px_rgba(0,0,0,0.05),0_30.148px_12.414px_rgba(0,0,0,0.01),0_47.883px_13.301px_rgba(0,0,0,0.00)] px-4 lg:px-6">
          <div className="flex items-center gap-4 lg:gap-[44px]">
            <img
              src={avuaLogo}
              alt="Avua Logo"
              className="w-[81px] h-[19px]  object-contain"
            />
            <nav className="flex items-center gap-[26px]">
              <a
                href="#"
                className="text-text-placeholder text-[16px] font-normal hover:text-text-main transition-colors"
              >
                Products
              </a>

              <a
                href="#"
                className="text-text-placeholder text-[16px] font-normal hover:text-text-main transition-colors"
              >
                Applicant
              </a>

              <a
                href="#"
                className="
      relative text-text-main text-[16px] font-normal
      after:absolute after:left-0 after:-bottom-[6px]
      after:h-[2px] after:w-full after:bg-black
    "
              >
                Job Openings
              </a>
            </nav>
          </div>

          <Button
            type="default"
            className="flex h-auto px-[18px] py-[18px] font-poppins rounded-[44px] border !border-avua-dark text-avua-dark text-[14px] font-semibold hover:!bg-avua-dark hover:!text-white transition-colors"
          >
            Sign up to avua today
          </Button>
        </div>
      </div>
    </>
  );
}
