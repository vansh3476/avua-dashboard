import energy from "../../assets/energy.png";
import construction from "../../assets/construction.png";
import lifeSciences from "../../assets/lifeScience.png";
import healthcare from "../../assets/healthcare.png";
import finance from "../../assets/finance.png";
import itTechnology from "../../assets/itTechnology.png";

const sectors = [
  { icon: energy, name: "Energy" },
  { icon: construction, name: "Construction" },
  { icon: lifeSciences, name: "Life Sciences" },
  { icon: healthcare, name: "Healthcare" },
  { icon: finance, name: "Finance" },
  { icon: itTechnology, name: "IT & Technology" },
];

export default function SectorList() {
  return (
    <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:w-[80%] xl:w-[60%] mb-6 sm:mb-8">
      {sectors.map((sector) => (
        <div className="rounded-xl px-4 flex items-center" key={sector.name}>
          <img src={sector.icon} alt={sector.name} className="w-8 h-8 mr-3" />
          <span className="text-sm sm:text-base font-medium text-text-main">
            {sector.name}
          </span>
        </div>
      ))}
    </div>
  );
}
