// features/queries/hooks/useQueries.js
import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import axiosInstance from "../../../utils/axiosInstance";
import usePagination from "../../../hooks/usePagination";
import { daysFromDate } from "../../../utils/daysFromDate";
import formatDate, { getTimeFromTimestamp } from "../../../utils/formateDate";

export const useQueries = () => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { isSubmitting },
    reset,
    watch,
  } = useForm();
  const { rolesByBranch } = useSelector((state) => state.auth);
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedBranch, setSelectedBranch] = useState();
  const [allQueries, setAllQueries] = useState([]); // Raw data
  const [filteredQueries, setFilteredQueries] = useState([]); // Filtered results

  // Filter state to avoid dependency loops
  const [filterState, setFilterState] = useState({});
  const previousFilterRef = useRef(filterState);

  const [addQuery, setAddQuery] = useState(false);
  const [editQuery, setEditQuery] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [filterForm, setFilterForm] = useState(false);

  const [assignToModel, setAssignToModel] = useState(null);
  const [assignToRoles, setAssignToRoles] = useState({});
  const [viewProposal, setViewProposal] = useState(null);

  const [status, setStatus] = useState("total");

  const dataColumns = useMemo(
    () => [
      { style: "bg-[#212121]/80", label: "Total", key: "total" },
      { style: "bg-[#655BE6]/80", label: "New", key: "new" },
      { style: "bg-[#0CB5B5]/80", label: "Active", key: "active" },
      { style: "bg-[#0025C6]/80", label: "No Connect", key: "no_connect" },
      { style: "bg-[#E45555]/80", label: "Hot Lead", key: "hot_lead" },
      { style: "bg-[#FF6600]/80", label: "Follow Up", key: "follow_up" },
      {
        style: "bg-[#CC00A9]/80",
        label: "Proposal Sent",
        key: "proposal_sent",
      },
      { style: "bg-[#FFC107]/80", label: "Future Plan", key: "future_plan" },
      { style: "bg-[#46CD93]/80", label: "Confirmed", key: "confirmed" },
      { style: "bg-[#6C757D]/80", label: "Cancelled", key: "cancelled" },
      { style: "bg-[#F9392F]/80", label: "Invalid", key: "invalid" },
    ],
    []
  );

  const getAssignToRoles = useCallback(async () => {
    if (!selectedBranch?._id) return;
    try {
      const res = await axiosInstance.get("query/assignees/get", {
        params: { branchId: selectedBranch._id },
      });
      setAssignToRoles(res?.data?.userData || {});
    } catch (error) {
      console.error("Error in Fetching AssignTo Roles", error);
    }
  }, [selectedBranch?._id]);

  // Stable filter function - no filteredQueries dependency
  const applyFilters = useCallback((queries, filters) => {
    let result = [...queries];

    const toSimpleDate = (timestamp) => {
      if (!timestamp) return "";
      const d = new Date(timestamp);
      if (isNaN(d.getTime())) return "";
      return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0"),
      ].join("-");
    };

    if (filters.keyword?.trim()) {
      const keyword = filters.keyword.toLowerCase();
      result = result.filter(
        (q) =>
          (q?.firstName && q.firstName.toLowerCase().includes(keyword)) ||
          (q?.lastName && q.lastName.toLowerCase().includes(keyword)) ||
          (q?.email && q.email.toLowerCase().includes(keyword)) ||
          (q?.mobile && q.mobile.includes(keyword)) ||
          (q?.remark && q.remark.toLowerCase().includes(keyword))
      );
    }

    if (filters.destination) {
      result = result.filter((q) => q.destination === filters.destination);
    }

    if (filters.user) {
      result = result.filter((q) => q.assignTo === filters.user);
    }

    if (filters.leadSource) {
      result = result.filter((q) => q.leadSource?.name === filters.leadSource);
    }

    if (filters.type) {
      result = result.filter(
        (q) => q.type && q.type.toLowerCase() === filters.type.toLowerCase()
      );
    }

    if (filters.fromDate) {
      result = result.filter(
        (q) => toSimpleDate(q.createdAt) >= filters.fromDate
      );
    }
    if (filters.toDate) {
      result = result.filter(
        (q) => toSimpleDate(q.createdAt) <= filters.toDate
      );
    }

    if (filters.status) {
      result = result.filter(
        ({ status }) => status === filters.status || filters.status === "total"
      );
    }

    return result;
  }, []);

  const handleFilterFormSubmit = useCallback(
    (data) => {
      if (!data) return;
      const params = {};
      Object.entries(data).forEach(([key, value]) => {
        if (!value) return;
        if (key === "assignTo" || key.startsWith("assignTo_")) return;
        if (key === "user") {
          params.assignTo = value;
        } else {
          params[key] = value;
        }
      });
      setSearchParams(params);
    },
    [setSearchParams]
  );

  useEffect(() => {
    if (!allQueries.length) return;

    const dataFromParams = {};
    for (const [key, value] of searchParams.entries()) {
      if (key === "assignTo") dataFromParams.user = value;
      else dataFromParams[key] = value;
    }

    if (
      JSON.stringify(dataFromParams) !==
      JSON.stringify(previousFilterRef.current)
    ) {
      setFilterState(dataFromParams);
      previousFilterRef.current = dataFromParams;
    }
  }, [searchParams, allQueries.length]);

  useEffect(() => {
    if (allQueries.length) {
      const result = applyFilters(allQueries, filterState);
      setFilteredQueries(result);
    }
  }, [allQueries, filterState, applyFilters]);

  const stats = useMemo(() => {
    const counts = allQueries.reduce((acc, query) => {
      acc.total = (acc.total || 0) + 1;
      acc[query.status] = (acc[query.status] || 0) + 1;
      return acc;
    }, {});

    return dataColumns.map((col) => ({
      ...col,
      count: counts[col.key] || 0,
    }));
  }, [allQueries, dataColumns]);

  const getQueriesByBranch = useCallback(async () => {
    if (!selectedBranch?._id) return;
    try {
      const { data } = await axiosInstance.get(
        `/query/get/branch/${selectedBranch._id}`
      );
      if (data.success) {
        setAllQueries(data.queries);
      }
    } catch (error) {
      console.log(error);
    }
  }, [selectedBranch?._id]);

  useEffect(() => {
    if (selectedBranch) {
      getQueriesByBranch();
    }
  }, [selectedBranch?._id]);

  useEffect(() => {
    if (selectedBranch && allQueries.length) {
      getAssignToRoles();
    }
  }, [selectedBranch, allQueries.length, getAssignToRoles]);

  useEffect(() => {
    if (status === "total") {
      setValue("status", "");
    } else {
      setValue("status", status);
    }
  }, [status]);

  const {
    currentPage,
    totalPages,
    currentData,
    goToPage,
    changeItemsPerPage,
    itemsPerPage,
    totalRecords,
  } = usePagination(filteredQueries, 10);

  const handleWhatsappShare = useCallback((queryId) => {
    const queryLink = `${import.meta.env.VITE_FRONTEND_URL
      }queries/queries-details/${queryId}`;
    const message = `Check this query: ${queryLink}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  }, []);

  const handleEmailShare = useCallback((queryId) => {
    const queryLink = `${import.meta.env.VITE_FRONTEND_URL
      }queries/queries-details/${queryId}`;
    const subject = "Check this query";
    const body = `Hi,%0A%0AI wanted to share this query with you:%0A${queryLink}%0A%0ABest regards.`;
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
    window.location.href = mailtoUrl;
  }, []);

  const updateAssignTo = useCallback(
    async (queryId, department, userId) => {
      const payload = { _id: queryId, department, userId };
      try {
        const res = await axiosInstance.post(
          "/query/assignees/update",
          payload
        );
        toast.success(res.data.message);
        // Refresh data after update
        if (selectedBranch?._id) getQueriesByBranch();
      } catch (err) {
        console.error("Error updating assignTo:", err);
        throw err;
      }
    },
    [selectedBranch?._id, getQueriesByBranch]
  );

  return {
    // form
    register,
    handleSubmit,
    control,
    setValue,
    isSubmitting,
    reset,
    watch,

    // state
    rolesByBranch,
    searchParams,
    setSearchParams,
    selectedBranch,
    setSelectedBranch,
    filterForm,
    setFilterForm,
    addQuery,
    setAddQuery,
    editQuery,
    setEditQuery,
    selectedQuery,
    setSelectedQuery,
    assignToModel,
    setAssignToModel,
    assignToRoles,
    viewProposal,
    setViewProposal,
    setStatus,
    status,

    // data
    currentData,
    filteredQueries,
    stats,

    // pagination
    currentPage,
    totalPages,
    goToPage,
    changeItemsPerPage,
    itemsPerPage,
    totalRecords,

    // actions
    handleFilterFormSubmit,
    handleWhatsappShare,
    handleEmailShare,
    updateAssignTo,
    fetchQueriesDetails: getQueriesByBranch,
    onResetFilters: () => {
      reset();
      setFilterState({});
      setSearchParams({});
    },

    // utils
    formatDate,
    getTimeFromTimestamp,
    daysFromDate,
  };
};
