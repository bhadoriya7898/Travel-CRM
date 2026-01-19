// features/queries/hooks/useProposalFinal.js
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";
import { formateDayWiseBuildItems } from "../../../utils/common/itineraryFinal";

export const useProposalFinal = () => {
  const { user } = useSelector((state) => state.auth);
  const { proposalId, queryId } = useParams();

  const [itinerariesDetails, setItinerariesDetails] = useState(null);
  const [dayWiseBuildItems, setDayWiseBuildItems] = useState(null);

  useEffect(() => {
    const fetchItinerary = async () => {
      try {
        const res = await axiosInstance.get(
          `query/${queryId}/proposals/${proposalId}`
        );
        setItinerariesDetails(res?.data?.proposal?.itinerary);
      } catch (error) {
        console.log(error);
        toast.error("Not getting itinerary");
      }
    };

    if (proposalId && queryId) fetchItinerary();
  }, [proposalId, queryId]);

  useEffect(() => {
    const result = formateDayWiseBuildItems(itinerariesDetails?.build);
    console.log(result);
    setDayWiseBuildItems(result);
  }, [itinerariesDetails]);

  return {
    user,
    itinerariesDetails,
    dayWiseBuildItems,
  };
};
