import { IoLocationSharp } from "react-icons/io5";
import { CgArrowLongRightC } from "react-icons/cg";
import { FaCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line no-unused-vars
const TopDestinationsRow = ({ destinations, Button }) => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-[42px] p-[20px] rounded-[20px] border-1 border-border-color w-full bg-white">
      <div className="flex flex-row gap-[20px] flex-wrap">
        <Button className="bg-primary text-white">
          <IoLocationSharp />
          Top Destinations
        </Button>

        <span className="flex items-center justify-between">
          <CgArrowLongRightC size={25} />
          <FaCircle size={7} />
        </span>

        <div className="flex flex-row gap-[10px] flex-wrap">
          {destinations?.length > 0 ? (
            destinations.map(({ destination, count }) => (
              <Button
                key={destination}
                onClick={() => navigate(`/queries?destination=${destination}`)}
                className="text-primary capitalize"
              >
                {destination} ({count})
              </Button>
            ))
          ) : (
            <div className="flex  items-center  text-text-secondary font-medium">
              No records found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TopDestinationsRow;
