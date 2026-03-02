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
              className="bg-secondery p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between relative w-full min-w-0"
            >
              <span className="absolute -top-2 -left-2 bg-primary/15 p-1 rounded-full cursor-pointer">
                {Icon ? <Icon size={18} className="text-text-primary" /> : null}
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full min-w-0">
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
                  className="w-full sm:w-32 h-40 sm:h-32 object-cover border rounded-lg flex-shrink-0 cursor-pointer"
                />

                <div className="flex flex-col gap-1 min-w-0">
                  <h1 className="text-sm sm:text-base font-semibold truncate">{item?.name}</h1>
                  <h3 className="text-xs sm:text-sm text-gray-600 truncate">{item?.date}</h3>
                </div>
              </div>
              <div className="w-full sm:w-auto flex sm:justify-end">
                <Button
                  className="w-full sm:w-auto bg-primary text-white hover:opacity-90 justify-center text-sm px-3 py-2"
                  onClick={() => {
                    setEditItinerary(true);
                    setSelectedItinerary(item);
                  }}
                >
                  <RiEdit2Line className="shrink-0" /> Edit
                </Button>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-gray-500 text-sm px-2">No Day Itinerary found for this day.</p>
      )}
    </>
  );
};

export default DayWiseBuildItems;
