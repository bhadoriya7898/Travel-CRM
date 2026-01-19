// features/itineraries/hooks/useItineraryPrice.js
import { useParams } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

export const useItineraryPrice = () => {
  const { itineraryId } = useParams();

  const fetchItineraryData = async () => {
    const res = await axiosInstance.get(`itinerary/get/${itineraryId}`);
    return res.data.itinerary;
  };

  const updateAccommodationPrice = async (accId, payload) =>
    axiosInstance.post(
      `itinerary/price/${itineraryId}/accommodation/${accId}`,
      payload
    );

  const updateActivityPrice = async (actId, payload) =>
    axiosInstance.post(
      `itinerary/price/${itineraryId}/activity/${actId}`,
      payload
    );

  const updateTransportPrice = async (transId, payload) =>
    axiosInstance.post(
      `itinerary/price/${itineraryId}/transport/${transId}`,
      payload
    );

  const updateInsurancePrice = async (insuId, payload) =>
    axiosInstance.post(
      `itinerary/price/${itineraryId}/insurance/${insuId}`,
      payload
    );

  const updateFlightPrice = async (flightId, payload) =>
    axiosInstance.post(
      `itinerary/price/${itineraryId}/flight/${flightId}`,
      payload
    );

  const updateTaxAndDiscount = async (payload) =>
    axiosInstance.post(`itinerary/price/${itineraryId}/tax-discount`, payload);

  const updateExtraMarkup = async (payload) =>
    axiosInstance.post(`itinerary/price/${itineraryId}/extra-markup`, payload);

  return {
    itineraryId,
    fetchItineraryData,
    updateAccommodationPrice,
    updateActivityPrice,
    updateTransportPrice,
    updateInsurancePrice,
    updateFlightPrice,
    updateTaxAndDiscount,
    updateExtraMarkup,
  };
};
