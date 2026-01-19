import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";

const monthOrder = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

const LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const useDashboardData = (selectedBranch) => {
  const { user } = useSelector((state) => state.auth);
  const [dashboardDetails, setDashboardDetails] = useState({});
  const [chartData, setChartData] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [maxScale, setMaxScale] = useState(0);
  const todaysDate = new Date();
  const formattedDate = todaysDate.toISOString().split("T")[0];

  const fetchDashboardDetails = async (branchId) => {
    try {
      const params = {};
      if (branchId) params.branch = branchId;

      const res = await axiosInstance.get("dashboard/get", { params });
      const data = res?.data || {};
      setDashboardDetails(data);

      const queryChart = data.queryChart;
      if (queryChart) {
        const confirmedData = monthOrder.map(
          (m) => queryChart[m]?.confirmedQueries || 0
        );
        const notConfirmedData = monthOrder.map(
          (m) => queryChart[m]?.notConfirmedQueries || 0
        );
        const totalData = confirmedData.map((v, i) => v + notConfirmedData[i]);
        const maxTotal = Math.max(...totalData);
        setMaxScale(maxTotal + 10);

        setChartData({
          labels: LABELS,
          datasets: [
            {
              label: "Confirmed Queries",
              data: confirmedData,
              backgroundColor: "#673EE2", // gradients added later
              stack: "combined",
              borderRadius: 8,
            },
            {
              label: "Not Confirmed Queries",
              data: notConfirmedData,
              backgroundColor: "#D9D9D9",
              stack: "combined",
              borderRadius: 8,
            },
          ],
        });
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
      setDashboardDetails({});
    }
  };

  // Initial + branch-based fetch
  useEffect(() => {
    if (user?.userType === "admin") {
      if (selectedBranch?._id) {
        fetchDashboardDetails(selectedBranch._id);
      }
    } else {
      fetchDashboardDetails();
    }
  }, [selectedBranch?._id, user?.userType]);

  // Chart options when maxScale changes
  useEffect(() => {
    setChartOptions({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { padding: 30 },
        },
        y: {
          stacked: true,
          min: 0,
          max: maxScale,
          grid: {
            display: true,
            borderDash: [20, 20],
            lineWidth: 1,
            color: "rgba(0,0,0,0.1)",
          },
        },
      },
    });
  }, [maxScale]);

  return {
    user,
    dashboardDetails,
    chartData,
    chartOptions,
    formattedDate,
  };
};
