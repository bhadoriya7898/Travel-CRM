import { RiEdit2Line } from "react-icons/ri";
import {
  accommodation as AccommodationIcon,
  activity as ActivityIcon,
  flight as FlightIcon,
  insurance as InsuranceIcon,
  transport as TransportIcon,
} from "../../utils/ititneraryIcons.js";
import Button from "../ui/Button.jsx";
const iconsMap = {
  accommodation: AccommodationIcon,
  activity: ActivityIcon,
  flight: FlightIcon,
  insurance: InsuranceIcon,
  transport: TransportIcon,
};
const DayWiseBuildItems = ({
  dayWiseBuildItems,
  selectedDate,
  setImageUploader,
  setEditItinerary,
  setSelectedItinerary,
}) => {
  return (
    <>
      {dayWiseBuildItems?.[selectedDate]?.length > 0 ? (
        dayWiseBuildItems[selectedDate].map((item, index) => {
          const Icon = iconsMap[item?.service];
          return (
            <div
              key={index}
              className="bg-secondery p-[20px] rounded-[20px] h-[166px] min-h-[166px] flex flex-row gap-[10px] items-center justify-between flex-wrap relative mx-[20px] my-[15px]"
            >
              <span className="absolute -top-3 -left-3 bg-primary/15 p-1 rounded-full cursor-pointer">
                {Icon ? <Icon size={18} className="text-text-primary" /> : null}
              </span>

              <div className="flex flex-row items-center h-full gap-[10px]">
                <img
                  onClick={() =>
                    setImageUploader({
                      isOpen: true,
                      category: item?.service,
                      _id: item?._id,
                      buildId: item?.buildId,
                    })
                  }
                  src={item?.image}
                  alt="img"
                  className="h-full border-1 rounded-[10px] aspect-square cursor-pointer"
                />

                <div className="flex flex-col">
                  <h1>{item?.name}</h1>
                  <h3>{item?.date}</h3>
                </div>
              </div>
              <div>
                <Button
                  className="bg-primary text-white  hover:opacity-90"
                  onClick={() => {
                    setEditItinerary(true);
                    setSelectedItinerary(item);
                  }}
                >
                  <RiEdit2Line /> Edit
                </Button>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-gray-500">No Day Itinerary found for this day.</p>
      )}
    </>
  );
};

export default DayWiseBuildItems;
