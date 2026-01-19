// features/queries/hooks/useProposalPrice.js
import { useParams } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";

export const useProposalPrice = () => {
  const { proposalId, queryId } = useParams();

  const fetchItineraryData = async () => {
    const res = await axiosInstance.get(
      `query/${queryId}/proposals/${proposalId}`
    );
    return res.data.proposal.itinerary;
  };

  const updateAccommodationPrice = async (accId, payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/accommodation/${accId}`,
      payload
    );

  const updateActivityPrice = async (actId, payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/activity/${actId}`,
      payload
    );

  const updateTransportPrice = async (transId, payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/transport/${transId}`,
      payload
    );

  const updateInsurancePrice = async (insuId, payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/insurance/${insuId}`,
      payload
    );

  const updateFlightPrice = async (flightId, payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/flight/${flightId}`,
      payload
    );

  const updateTaxAndDiscount = async (payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/tax-discount`,
      payload
    );

  const updateExtraMarkup = async (payload) =>
    axiosInstance.post(
      `query/${queryId}/proposals/${proposalId}/price/extra-markup`,
      payload
    );

  return {
    proposalId,
    queryId,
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
