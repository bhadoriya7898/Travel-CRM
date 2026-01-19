import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useMISReport = () => {
  const [misReport, setMisReport] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBranches, setFilteredBranches] = useState([]);

  const fetchMisReport = async (range) => {
    try {
      const { data } = await axiosInstance.get(
        `/reports/mis/get?fromDate=${range?.fromDate || ""}&toDate=${
          range?.toDate || ""
        }`
      );
      if (data.success) {
        setMisReport(data.misReport || []);
        console.log(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filterByBranch = () => {
    if (!misReport) {
      setFilteredBranches([]);
      return;
    }
    if (!selectedBranch?._id) {
      setFilteredBranches(misReport);
      return;
    }
    const filtered = misReport.filter(
      ({ branch }) => branch?._id === selectedBranch._id
    );
    setFilteredBranches(filtered);
  };

  useEffect(() => {
    fetchMisReport({});
  }, []);

  useEffect(() => {
    filterByBranch();
  }, [selectedBranch, misReport]);

  return {
    misReport,
    filteredBranches,
    selectedBranch,
    setSelectedBranch,
    fetchMisReport,
    filterByBranch,
  };
};
