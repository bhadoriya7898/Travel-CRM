import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";

export const useClientAccount = (clientId) => {
  const [{ client, clientDetails }, setClientData] = useState({
    client: null,
    clientDetails: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClientDetails = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(`client/get/${clientId}`);
        if (!data.success) {
          toast.error("Failed to get client detials");
          return;
        }
        setClientData({
          client: data?.client,
          clientDetails: data?.clientDetails,
        });
        toast.success(data.message);
      } catch (error) {
        console.error(error);
        toast.error("Failed to get client detials");
      } finally {
        setLoading(false);
      }
    };
    if (clientId) fetchClientDetails();
  }, [clientId]);

  return { client, clientDetails, loading };
};
