import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/minorComponent/Loader";
import FinalBase from "../components/shared/FinalBase";
import axiosInstance from "../utils/axiosInstance";
import { formateDayWiseBuildItems } from "../utils/common/itineraryFinal";

const ViewItinerary = ({ type = "itinerary", showPrice }) => {
  const { id, queryId, proposalId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dayWiseBuildItems, setDayWiseBuildItems] = useState({});

  useEffect(() => {
    if (data) {
      const result = formateDayWiseBuildItems(data?.build);
      console.log(result);
      setDayWiseBuildItems(result);
    }
  }, [data]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let response;
        let fetchedData;
        if (type === "itinerary" && id) {
          response = await axiosInstance.get(`itinerary/get/${id}`);
          fetchedData = response.data.itinerary;
        } else if (type === "proposal" && queryId && proposalId) {
          response = await axiosInstance.get(
            `query/${queryId}/proposals/${proposalId}`
          );
          const proposal = response.data.proposal;
          fetchedData = { ...proposal.itinerary, user: proposal.user };
        }

        if (fetchedData) {
          setData(fetchedData);
        } else {
          setError("No data found");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load itinerary. Link might be expired or invalid.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [type, id, queryId, proposalId]);

  if (loading)
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Loader />
      </div>
    );

  if (error)
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-400">Oops!</h1>
        <p className="text-gray-500">{error}</p>
      </div>
    );

  console.log(data);

  return (
    <div className="max-w-[1200px] mx-auto p-4 md:p-8 bg-gray-50 min-h-screen">
      {data && (
        <FinalBase
          data={data}
          user={
            data.user || { firstName: "Admin", email: "support@tripocio.com" }
          }
          dayWiseBuildItems={dayWiseBuildItems || []}
          hidePrice={!showPrice}
        />
      )}
    </div>
  );
};

export default ViewItinerary;
