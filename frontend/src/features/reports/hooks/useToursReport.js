import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useToursReport = () => {
  const [toursReport, setToursReport] = useState();
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBranch, setFilteredBranch] = useState(null);

  const fetchToursReport = async (range) => {
    try {
      const { data } = await axiosInstance.get(
        `/reports/tours/get?fromDate=${range?.fromDate || ""}&toDate=${
          range?.toDate || ""
        }`
      );
      if (data.success) {
        console.log(data);
        setToursReport(data.toursReport);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchToursReport({});
  }, []);

  useEffect(() => {
    if (!toursReport || !selectedBranch?._id) {
      setFilteredBranch(null);
      return;
    }
    const branchData = toursReport.find(
      ({ branch }) => branch === selectedBranch._id
    );
    setFilteredBranch(branchData || null);
  }, [selectedBranch, toursReport]);
  const stats = {
    total: filteredBranch?.stats?.total || 0,
    completed: filteredBranch?.stats?.completed || 0,
    upcoming: filteredBranch?.stats?.upcoming || 0,
  };

  const rows = filteredBranch?.reports || [];

  return {
    selectedBranch,
    setSelectedBranch,
    fetchToursReport,
    stats,
    rows,
  };
};
