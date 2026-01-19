import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useCorporateList = (searchTerm, selectedBranch) => {
  const [corporateDetails, setCorporateDetails] = useState();
  const [filteredCorporates, setFilteredCorporates] = useState();

  const fetchCorporateDetails = async () => {
    try {
      const res = await axiosInstance.get("corporate/get");
      setCorporateDetails(res?.data?.corporates);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCorporateDetails();
  }, []);

  useEffect(() => {
    if (!corporateDetails) {
      setFilteredCorporates([]);
      return;
    }

    let filtered = corporateDetails;

    if (selectedBranch?._id) {
      filtered = filtered.filter(({ branch }) => branch === selectedBranch._id);
    }

    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(({ firstName = "", lastName = "" }) => {
        const fullName = `${firstName} ${lastName}`.toLowerCase();
        return (
          fullName.includes(term) ||
          firstName.toLowerCase().includes(term) ||
          lastName.toLowerCase().includes(term)
        );
      });
    }

    setFilteredCorporates(filtered);
  }, [corporateDetails, searchTerm, selectedBranch]);

  return { corporateDetails, filteredCorporates, fetchCorporateDetails };
};
