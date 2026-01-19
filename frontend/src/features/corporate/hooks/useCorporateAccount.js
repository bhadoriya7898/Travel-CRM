import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";
import { toast } from "react-toastify";

export const useCorporateAccount = (corporateId) => {
  const [{ corporate, corporateDetails }, setCorporate] = useState({
    corporate: null,
    corporateDetails: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCorporateDetails = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(
          `corporate/get/${corporateId}`
        );
        if (!data.success) {
          toast.error("Failed to fetch corporate data.");
          return;
        }
        setCorporate({
          corporate: data.corporate,
          corporateDetails: data.corporateDetails,
        });
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch corporate data");
      } finally {
        setLoading(false);
      }
    };

    if (corporateId) fetchCorporateDetails();
  }, [corporateId]);

  return { corporate, corporateDetails, loading };
};
