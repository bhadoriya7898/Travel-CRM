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
    if (!branchId) return; // HARD GUARD

    try {
      const res = await axiosInstance.get("/dashboard/get", {
        params: { branch: branchId },
      });

      const data = res?.data || {};
      setDashboardDetails(data);

      const queryChart = data.queryChart;
      if (!queryChart) {
        setChartData(null);
        return;
      }

      const confirmedData = monthOrder.map(
        (m) => queryChart[m]?.confirmedQueries || 0
      );
      const notConfirmedData = monthOrder.map(
        (m) => queryChart[m]?.notConfirmedQueries || 0
      );

      const totalData = confirmedData.map(
        (v, i) => v + notConfirmedData[i]
      );

      const maxTotal = Math.max(...totalData);
      setMaxScale(maxTotal + 10);

      setChartData({
        labels: LABELS,
        datasets: [
          {
            label: "Confirmed Queries",
            data: confirmedData,
            backgroundColor: "#673EE2",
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
    } catch (error) {
      if (error.response?.status === 404 && error.response?.data?.subscription) {
        setDashboardDetails({ subscription: error.response.data.subscription });
      } else {
        setDashboardDetails({});
      }
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Dashboard load failed";
      toast.error(msg);
    }
  };

  //  ONLY BRANCH DRIVEN
  useEffect(() => {
    if (!user?.userType) return;

    if (
      user.userType === "admin" ||
      user.userType === "superAdmin"
    ) {
      if (selectedBranch?._id) {
        fetchDashboardDetails(selectedBranch._id);
      }
      return;
    }

    // manager / employee
    fetchDashboardDetails(user?.branch);
  }, [selectedBranch?._id, user?.userType]);

  useEffect(() => {
    setChartOptions({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: {
          stacked: true,
          min: 0,
          max: maxScale,
          grid: { borderDash: [20, 20] },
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
