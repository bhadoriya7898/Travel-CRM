import { RiProfileLine } from "react-icons/ri";
import { LuClipboardPlus } from "react-icons/lu";
import { MdOutlineCorporateFare } from "react-icons/md";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line no-unused-vars
const SummaryCard = ({ icon: Icon, label, to }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(to)}
      className="cursor-pointer bg-white flex flex-row items-center w-full md:min-w-[317px] md:[width:calc(33%-22px)] h-[109px] p-[17px] border-border-color border-1 rounded-[20px] gap-[60px]"
    >
      <span className="w-[75px] h-[75px] bg-secondery p-[20px] flex items-center justify-center rounded-[20px]">
        <Icon className="h-full w-full" />
      </span>
      <span>
        <h1 className="font-semibold font-outfit text-[24px] text-text-primary">
          {label}
        </h1>
      </span>
    </div>
  );
};

const SummaryCardsRow = () => (
  <div className="flex flex-wrap w-full gap-[20px] justify-center md:justify-between ">
    <SummaryCard icon={RiProfileLine} label="Client" to="/clients" />
    <SummaryCard icon={LuClipboardPlus} label="Query" to="/queries" />
    <SummaryCard
      icon={MdOutlineCorporateFare}
      label="Itinerary"
      to="/itineraries"
    />
  </div>
);

export default SummaryCardsRow;
