import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useCollectionReport = () => {
  const [collectionReport, setCollectionReport] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [summaryColumns, setSummaryColumns] = useState([
    { style: "bg-[#655BE6]/20", label: "Total Amount", key: "total", count: 0 },
    { style: "bg-[#0CB5B5]/20", label: "Received", key: "received", count: 0 },
    { style: "bg-[#FF6600]/20", label: "Pending", key: "pending", count: 0 },
  ]);

  const fetchCollectionReport = async (range) => {
    try {
      const { data } = await axiosInstance.get(
        `/reports/collection/get/branch/${selectedBranch._id}?fromDate=${
          range?.fromDate || ""
        }&toDate=${range?.toDate || ""}`
      );
      if (data.success) {
        setCollectionReport(data.collectionsReport || []);
        setSummaryColumns((prev) =>
          prev.map((d) => ({
            ...d,
            count: data.amountReport?.[d.key] || 0,
          }))
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedBranch) {
      fetchCollectionReport({});
    }
  }, [selectedBranch]);

  return {
    collectionReport,
    selectedBranch,
    setSelectedBranch,
    filteredBranches,
    setFilteredBranches,
    summaryColumns,
    setSummaryColumns,
    fetchCollectionReport,
  };
};
