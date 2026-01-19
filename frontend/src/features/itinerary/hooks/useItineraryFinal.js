// features/itineraries/hooks/useItineraryFinal.js
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";
import { formateDayWiseBuildItems } from "../../../utils/common/itineraryFinal";

export const useItineraryFinal = () => {
  const { user } = useSelector((state) => state.auth);
  const { itineraryId } = useParams();

  const [itinerariesDetails, setItinerariesDetails] = useState(null);
  const [dayWiseBuildItems, setDayWiseBuildItems] = useState({});

  useEffect(() => {
    const fetchItinerary = async () => {
      try {
        const res = await axiosInstance.get(`itinerary/get/${itineraryId}`);
        setItinerariesDetails(res.data.itinerary);
      } catch (error) {
        console.log(error);
        toast.error("Not getting itinerary");
      }
    };
    if (itineraryId) fetchItinerary();
  }, [itineraryId]);

  useEffect(() => {
    const result = formateDayWiseBuildItems(itinerariesDetails?.build);
    setDayWiseBuildItems(result);
  }, [itinerariesDetails]);

  return {
    user,
    itinerariesDetails,
    dayWiseBuildItems,
  };
};
