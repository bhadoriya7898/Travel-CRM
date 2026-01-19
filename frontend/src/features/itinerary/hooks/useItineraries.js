import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";
import { daysFromDate } from "../../../utils/daysFromDate";
import formatDate from "../../../utils/formateDate";
import usePagination from "../../../hooks/usePagination";

export const useItineraries = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const queryId = params.get("queryId");

  const [searchTerm, setSearchTerm] = useState("");
  const [itinerariesDetails, setItinerariesDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [addItineraries, setAddItineraries] = useState(false);

  const fetchItinerariesDetails = async () => {
    try {
      const res = await axiosInstance.get("itinerary/get");
      setItinerariesDetails(res?.data?.itineraries || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleInsertItinerary = async (itineraryId) => {
    try {
      await axiosInstance.post("/query/create/proposals", {
        _id: queryId,
        itineraryId,
      });
      navigate(`/queries/queries-details/${queryId}`);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDuplicate = async (itineraryId) => {
    try {
      const payload = { itineraryId };
      const res = await axiosInstance.post("/itinerary/duplicate", payload);
      toast(res.data.message);
      fetchItinerariesDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    fetchItinerariesDetails();
  }, []);

  useEffect(() => {
    let filtered = itinerariesDetails;
    console.log(itinerariesDetails);
    if (selectedBranch?._id) {
      filtered = filtered.filter(({ branch }) => branch === selectedBranch._id);
    }

    console.log(filtered);

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(({ itineraryName }) =>
        itineraryName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBranches(filtered);
  }, [selectedBranch, itinerariesDetails, searchTerm]);

  const tbColumns = [
    { key: "itineraryName", label: "Title" },
    { key: "duration", label: "Duration" },
    { key: "priceDetails", label: "Price" },
    { key: "date", label: "Date" },
    { key: "view", label: "View" },
    { key: "duplicate", label: "Duplicate" },
    { key: "Insert", label: "" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredBranches,
    10
  );

  return {
    navigate,
    queryId,
    searchTerm,
    setSearchTerm,
    selectedBranch,
    setSelectedBranch,
    addItineraries,
    setAddItineraries,
    tbColumns,
    currentData,
    filteredBranches,
    currentPage,
    totalPages,
    goToPage,
    fetchItinerariesDetails,
    handleInsertItinerary,
    handleDuplicate,
    daysFromDate,
    formatDate,
  };
};
