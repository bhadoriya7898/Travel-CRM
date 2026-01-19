// features/queries/hooks/useInsertProposal.js
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../../utils/axiosInstance";
import { daysFromDate } from "../../../utils/daysFromDate";
import formatDate from "../../../utils/formateDate";

export const useInsertProposal = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const queryId = params.get("queryId");
  const branchId = params.get("branch");

  const [itinerariesDetails, setItinerariesDetails] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleInsertItinerary = async (itineraryId) => {
    try {
      await axiosInstance.post("/query/create/proposals", {
        _id: queryId,
        itineraryId,
      });
      navigate(`/queries/queries-details/${queryId}?active=proposals`);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchItinerariesDetails = async () => {
    try {
      const res = await axiosInstance.get(`itinerary/get/branch/${branchId}`);
      setItinerariesDetails(res?.data?.itineraries || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (branchId) {
      fetchItinerariesDetails();
    }
  }, [branchId, queryId]);

  const filteredItineraries = itinerariesDetails.filter((row) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return row.itineraryName?.toLowerCase().includes(term);
  });

  const tbColumns = [
    { key: "itineraryName", label: "Title" },
    { key: "Duration", label: "Duration" },
    { key: "price", label: "Price" },
    { key: "Date", label: "Date" },
    { key: "Insert", label: "" },
  ];

  return {
    navigate,
    queryId,
    searchTerm,
    setSearchTerm,
    filteredItineraries,
    tbColumns,
    handleInsertItinerary,
    daysFromDate,
    formatDate,
  };
};
