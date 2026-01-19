import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";

export const useAgentAccount = (agentId) => {
  const [{ agent, agentDetails }, setAgent] = useState({
    agent: null,
    agentDetails: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgentDetails = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(`agent/get/${agentId}`);
        if (!data.success) {
          toast.error("Failed to fetch agent data.");
          return;
        }
        setAgent({ agent: data.agent, agentDetails: data.agentDetails });
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch agent data.");
      } finally {
        setLoading(false);
      }
    };
    if (agentId) fetchAgentDetails();
  }, [agentId]);

  return { agent, agentDetails, loading };
};
