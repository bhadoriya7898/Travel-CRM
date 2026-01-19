// features/queries/hooks/useProposalBuild.js
import { useParams } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

export const useProposalBuild = () => {
  const { proposalId, queryId } = useParams();

  const fetchData = async () => {
    const res = await axiosInstance.get(
      `query/${queryId}/proposals/${proposalId}`
    );
    return res.data;
  };

  const postAccommodation = async (payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/build/accommodation`,
      payload
    );

  const updateAccommodation = async (accId, payload) =>
    axiosInstance.put(
      `query/${queryId}/proposals/${proposalId}/build/accommodation/${accId}`,
      payload
    );

  const postActivity = async (payload) =>
    axiosInstance.post(
      `/query/${queryId}/proposals/${proposalId}/build/activity`,
      payload
    );

  const updateActivity = async (actId, payload) =>
    axiosInstance.put(
      `/query/${queryId}/proposals/${proposalId}/build/activity/${actId}`,
      payload
    );

  const postTransport = async (payload) =>
    axiosInstance.post(
      `/query/${queryId}/proposals/${proposalId}/build/transport`,
      payload
    );

  const updateTransport = async (transId, payload) =>
    axiosInstance.put(
      `/query/${queryId}/proposals/${proposalId}/build/transport/${transId}`,
      payload
    );

  const postInsurance = async (payload) =>
    axiosInstance.post(
      `/query/${queryId}/proposals/${proposalId}/build/insurance`,
      payload
    );

  const updateInsurance = async (insuranceId, payload) =>
    axiosInstance.put(
      `/query/${queryId}/proposals/${proposalId}/build/insurance/${insuranceId}`,
      payload
    );

  const postFlight = async (payload) =>
    axiosInstance.post(
      `/query/${queryId}/proposals/${proposalId}/build/flight`,
      payload
    );

  const updateFlight = async (flightId, payload) =>
    axiosInstance.put(
      `/query/${queryId}/proposals/${proposalId}/build/flight/${flightId}`,
      payload
    );

  const postPackageTermsUpdate = (payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/itinerary/create`,
      payload,
      {
        params: { state: "packageTerms" },
      }
    );

  const postImageUpload = (payload) =>
    axiosInstance.patch(
      `query/${queryId}/proposals/${proposalId}/build-image`,
      payload,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

  const postCoverImageUpload = (payload) =>
    axiosInstance.patch(
      `query/${queryId}/proposals/${proposalId}/itinerary-image`,
      payload,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

  const postDayInfoUpdate = (payload) =>
    axiosInstance.put(
      `query/${queryId}/proposals/${proposalId}/update-day-info`,
      payload
    );

  return {
    proposalId,
    queryId,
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
