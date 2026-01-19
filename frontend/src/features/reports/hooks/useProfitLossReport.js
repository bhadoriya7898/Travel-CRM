import { useEffect, useMemo, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useProfitLossReport = (keyword, destination) => {
  const [profitAndLossDetails, setProfitAndLossDetails] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState();
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [dataColumns, setDataColumns] = useState([]);
  const [destinations, setDestinations] = useState([]);

  const destinationOptions = useMemo(
    () => [{ label: "All Destination", value: "" }, ...destinations],
    [destinations]
  );

  const fetchProfitAndLossDetails = async (fromDate, toDate) => {
    try {
      const res = await axiosInstance.get(
        `/reports/profit-loss/get/branch/${selectedBranch._id}?fromDate=${
          fromDate || ""
        }&toDate=${toDate || ""}`
      );
      const data = res?.data?.data || {};
      const combinedQueries = [
        ...(data.profitQueries || []),
        ...(data.lossQueries || []),
      ];
      setProfitAndLossDetails(combinedQueries);

      setDataColumns([
        {
          style: "bg-[#212121]/20",
          label: "Total Profit",
          key: "totalProfit",
          count: data.totalProfitAmount || 0,
        },
        {
          style: "bg-[#FF6600]/20",
          label: "Total Loss",
          key: "totalLoss",
          count: data.totalLossAmount || 0,
        },
        {
          style: "bg-[#0CB5B5]/20",
          label: "Net Profit",
          key: "netProfit",
          count: (
            (data.totalProfitAmount || 0) - (data.totalLossAmount || 0)
          ).toFixed(2),
        },
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  // main filter effect
  useEffect(() => {
    let filtered = profitAndLossDetails;

    if (destination && destination !== "") {
      const dest = destination.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.destination && item.destination.toLowerCase().includes(dest)
      );
    }

    if (keyword.trim() !== "") {
      const key = keyword.trim().toLowerCase();
      filtered = filtered.filter((item) => {
        return (
          (item.client && item.client.toLowerCase().includes(key)) ||
          (item.count && item.count.toString().includes(key)) ||
          (item.package && item.package.toLowerCase().includes(key)) ||
          (item.source && item.source.toLowerCase().includes(key)) ||
          (item.destination && item.destination.toLowerCase().includes(key))
        );
      });
    }

    setFilteredBranches(filtered);
  }, [profitAndLossDetails, selectedBranch, keyword, destination]);

  // destinations for selected branch
  useEffect(() => {
    const fetchDestinationsByBranch = async () => {
      try {
        const res = await axiosInstance.get(
          `/admin-settings/destination/get/${selectedBranch._id}`
        );
        setDestinations(
          (res.data.destinations || []).map(({ name }) => ({
            label: name,
            value: name,
          }))
        );
      } catch (error) {
        console.log(error);
      }
    };
    if (selectedBranch?._id) {
      fetchDestinationsByBranch();
    } else {
      setDestinations([]);
    }
  }, [selectedBranch]);

  // initial load
  useEffect(() => {
    if (selectedBranch) {
      fetchProfitAndLossDetails();
    }
  }, [selectedBranch]);

  return {
    selectedBranch,
    setSelectedBranch,
    filteredBranches,
    dataColumns,
    destinationOptions,
    fetchProfitAndLossDetails,
  };
};
