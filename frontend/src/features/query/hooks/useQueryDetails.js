// features/queries/hooks/useQueryDetails.js
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useMediaQuery } from "react-responsive";

import axiosInstance from "../../../utils/axiosInstance";
import formatDate, { getTimeFromTimestamp } from "../../../utils/formateDate";
import { QUERY_ACTIVE_TABS } from "../../../utils/OtherUtils";

export const useQueryDetails = () => {
  const { queryId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [editQuery, setEditQuery] = useState(false);
  const [queryDetails, setQueryDetails] = useState(null);
  const [queryStatus, setQueryStatus] = useState(null);

  const [activeTab, _setActiveTab] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get("active") || "queryDetails";
  });

  const setActiveTab = (tab) => {
    _setActiveTab(tab);
    const obj = new URLSearchParams(location.search);
    obj.set("active", tab);
    navigate(`${location.pathname}?${obj.toString()}`, { replace: true });
  };

  const isMediumDevice = useMediaQuery({ maxWidth: "1350px" });

  const fetchQueriesDetails = async () => {
    try {
      const res = await axiosInstance.get(`query/get/${queryId}`);
      setQueryDetails(res?.data?.query);
      setQueryStatus(res?.data?.query?.status);
    } catch (error) {
      console.error("Error in Fetching Query Data");
      console.log(error);
    }
  };

  const handleWhatsappShare = (id) => {
    const queryLink = `${import.meta.env.VITE_FRONTEND_URL
      }queries/queries-details/${id}`;
    const message = `Check this query: ${queryLink}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleEmailShare = (id) => {
    const queryLink = `${import.meta.env.VITE_FRONTEND_URL
      }queries/queries-details/${id}`;

    const subject = "Check this query";
    const body = `Hi,%0A%0AI wanted to share this query with you:%0A${queryLink}%0A%0ABest regards.`;

    const mailtoUrl = `mailto:?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;

    window.location.href = mailtoUrl;
  };

  const updateQueryStatus = async (status) => {
    if (status === "confirmed") {
      return toast.error("You can not mark as confirmed manually.");
    }
    try {
      const statusRes = await axiosInstance.post(`query/update/status`, {
        _id: queryId,
        status,
      });
      if (statusRes.status === 201) {
        setQueryStatus(status);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // sync activeTab with URL ?active= for Back button pushes and empty strings
  useEffect(() => {
    const obj = new URLSearchParams(location.search);
    const active = obj.get("active");

    if (!active) {
      obj.set("active", "queryDetails");
      navigate(`${location.pathname}?${obj.toString()}`, { replace: true });
    } else if (active !== activeTab) {
      _setActiveTab(active);
    }
  }, [location.search, activeTab, location.pathname, navigate]);

  useEffect(() => {
    fetchQueriesDetails();
  }, [queryId]);

  const createdText = formatDate(queryDetails?.createdAt);
  const updatedDate = formatDate(queryDetails?.updatedAt);
  const updatedTime = getTimeFromTimestamp(queryDetails?.updatedAt);

  return {
    queryId,
    editQuery,
    setEditQuery,
    queryDetails,
    activeTab,
    setActiveTab,
    queryStatus,
    setQueryStatus,
    isMediumDevice,
    fetchQueriesDetails,
    handleWhatsappShare,
    handleEmailShare,
    updateQueryStatus,
    createdText,
    updatedDate,
    updatedTime,
  };
};
