import { axiosInstance } from "../api/axiosInstance";

export const fetchDestinations = async (branchId) => {
  try {
    const res = await axiosInstance.get("admin-settings/destination/get");
    const allDestinations = res?.data?.destinations || [];

    return allDestinations
      .filter((des) => des?.branch?._id === branchId)
      .map((des) => ({
        value: des._id,
        label: des.name,
      }));
  } catch (error) {
    console.error("Error fetching destinations:", error);
    return [];
  }
};
