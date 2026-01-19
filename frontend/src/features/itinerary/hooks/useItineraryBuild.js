// features/itineraries/hooks/useItineraryBuild.js
import { useParams } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

export const useItineraryBuild = () => {
  const { itineraryId } = useParams();

  const fetchData = async (id) => {
    const res = await axiosInstance.get(`itinerary/get/${id}`);
    return res.data;
  };

  const postAccommodation = async (payload) =>
    axiosInstance.post(`itinerary/build/${itineraryId}/accommodation`, payload);

  const updateAccommodation = async (accId, payload) =>
    axiosInstance.put(
      `/itinerary/build/${itineraryId}/accommodation/${accId}`,
      payload
    );

  const postActivity = async (payload) =>
    axiosInstance.post(`itinerary/build/${itineraryId}/activity`, payload);

  const updateActivity = async (actId, payload) =>
    axiosInstance.put(
      `/itinerary/build/${itineraryId}/activity/${actId}`,
      payload
    );

  const postTransport = async (payload) =>
    axiosInstance.post(`/itinerary/build/${itineraryId}/transport`, payload);

  const updateTransport = async (transId, payload) =>
    axiosInstance.put(
      `/itinerary/build/${itineraryId}/transport/${transId}`,
      payload
    );

  const postInsurance = async (payload) =>
    axiosInstance.post(`/itinerary/build/${itineraryId}/insurance`, payload);

  const updateInsurance = async (insurId, payload) =>
    axiosInstance.put(
      `/itinerary/build/${itineraryId}/insurance/${insurId}`,
      payload
    );

  const postFlight = async (payload) =>
    axiosInstance.post(`/itinerary/build/${itineraryId}/flight`, payload);

  const updateFlight = async (flightId, payload) =>
    axiosInstance.put(
      `/itinerary/build/${itineraryId}/flight/${flightId}`,
      payload
    );

  const postPackageTermsUpdate = (payload) =>
    axiosInstance.post(`itinerary/create`, payload, {
      params: { state: "packageTerms" },
    });

  const postImageUpload = (payload) =>
    axiosInstance.put(
      `itinerary/update/service-image/${itineraryId}`,
      payload,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

  const postCoverImageUpload = (payload) =>
    axiosInstance.post(`itinerary/update/cover-image`, payload, {
      headers: { "Content-Type": "multipart/form-data" },
    });

  const postDayInfoUpdate = (payload) =>
    axiosInstance.put(`itinerary/update-day-info/${itineraryId}`, payload);

  return {
    itineraryId,
    fetchData,
    postAccommodation,
    updateAccommodation,
    postActivity,
    updateActivity,
    postTransport,
    updateTransport,
    postInsurance,
    updateInsurance,
    postFlight,
    updateFlight,
    postPackageTermsUpdate,
    postImageUpload,
    postCoverImageUpload,
    postDayInfoUpdate,
  };
};
