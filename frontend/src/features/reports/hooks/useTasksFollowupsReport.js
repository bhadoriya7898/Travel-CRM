import { useEffect, useMemo, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useTasksFollowupsReport = () => {
  const [allReports, setAllReports] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);

  const fetchFollowupReport = async (range = {}) => {
    try {
      const query =
        range.fromDate && range.toDate
          ? `?fromDate=${range.fromDate}&toDate=${range.toDate}`
          : "";

      const { data } = await axiosInstance.get(`/reports/followup/get${query}`);

      if (data.success) {
        setAllReports(data.followupReports || []);
      }
    } catch (error) {
      console.error("Error fetching followup reports:", error);
    }
  };

  useEffect(() => {
    fetchFollowupReport();
  }, []);

  const activeBranchReport = useMemo(() => {
    if (!allReports || !selectedBranch) return null;
    return allReports.find((item) => item.branch === selectedBranch._id);
  }, [allReports, selectedBranch]);

  const stats = useMemo(
    () => ({
      scheduled: activeBranchReport?.stats?.scheduled || 0,
      done: activeBranchReport?.stats?.done || 0,
      pending: activeBranchReport?.stats?.pending || 0,
    }),
    [activeBranchReport]
  );

  const summaryForExcel = [
    { label: "Scheduled", count: stats.scheduled },
    { label: "Done", count: stats.done },
    { label: "Pending", count: stats.pending },
  ];

  const rows = activeBranchReport?.reports || [];

  return {
    selectedBranch,
    setSelectedBranch,
    fetchFollowupReport,
    rows,
    stats,
    summaryForExcel,
  };
};
