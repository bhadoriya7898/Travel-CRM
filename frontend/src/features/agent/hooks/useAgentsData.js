import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

export const useAgentsData = (searchTerm, selectedBranch) => {
  const [agentDetails, setAgentDetails] = useState();
  const [filteredAgents, setFilteredAgents] = useState();

  const fetchAgentDetails = async () => {
    try {
      const res = await axiosInstance.get("agent/get");
      setAgentDetails(res?.data?.agents);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAgentDetails();
  }, []);

  useEffect(() => {
    if (!agentDetails) {
      setFilteredAgents([]);
      return;
    }

    let filtered = agentDetails;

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

    setFilteredAgents(filtered);
  }, [agentDetails, searchTerm, selectedBranch]);

  return { agentDetails, filteredAgents, fetchAgentDetails };
};
