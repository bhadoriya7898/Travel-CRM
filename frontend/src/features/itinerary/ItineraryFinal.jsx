// features/itineraries/ItineraryFinal.jsx
import FinalBase from "../../components/shared/FinalBase.jsx";
import { useItineraryFinal } from "./hooks/useItineraryFinal";

const ItineraryFinal = () => {
  const { user, itinerariesDetails, dayWiseBuildItems } = useItineraryFinal();

  return (
    <FinalBase
      data={itinerariesDetails}
      user={user}
      dayWiseBuildItems={dayWiseBuildItems}
    />
  );
};

export default ItineraryFinal;
