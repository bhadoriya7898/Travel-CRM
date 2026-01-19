import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useClientsData = (searchTerm, selectedBranch) => {
  const [clientsDetails, setClientsDetails] = useState();
  const [filteredClients, setFilteredClients] = useState();

  const fetchClientsDetails = async () => {
    try {
      const res = await axiosInstance.get("client/get");
      setClientsDetails(res?.data?.clients);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchClientsDetails();
  }, []);

  useEffect(() => {
    if (!clientsDetails) {
      setFilteredClients([]);
      return;
    }

    let filtered = clientsDetails;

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

    setFilteredClients(filtered);
  }, [clientsDetails, searchTerm, selectedBranch]);

  return { clientsDetails, filteredClients, fetchClientsDetails };
};
