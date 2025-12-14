import Header from "../components/Header";
import { jobData } from "../lib/utils";
import backgroundImage from "../assets/backgroundImage.png";
import HeroSection from "../components/HeroSection";
import JobListingsSection from "../components/JobListingsSection";
import AboutSection from "../components/AboutSection";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F8F9FE]">
      <img
        src={backgroundImage}
        alt="Background"
        className="absolute top-0 left-0 w-full h-[400px] lg:h-[810px] object-cover opacity-[0.22]"
      />
      <Header />

      <div className="relative pt-14 pb-10 lg:pb-10 overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-20">
          <HeroSection />
          <JobListingsSection jobs={jobData} />
        </div>
      </div>

      <AboutSection />
    </div>
  );
}
