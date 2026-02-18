import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

const useBranchDestinations = (branch) => {
  const [options, setOptions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get(
          `admin-settings/destination/get/${branch}`
        );

        const formatted =
          res?.data?.destinations?.map((d) => ({
            label: d.name,
            value: d.name,
          })) || [];

        setOptions(formatted);
      } catch (error) {
        console.error("Destination fetch error:", error);
      }
    };

    if (branch) fetchData();
  }, [branch]);

  return options;
};

export default useBranchDestinations;
