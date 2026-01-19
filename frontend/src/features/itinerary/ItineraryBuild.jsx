// features/itineraries/ItineraryBuild.jsx
import EditItinerary from "../../components/subComponents/ItineraryBuildForms/EditItineraryForm/EditItinerary.jsx";
import BuildBase from "../../components/shared/BuildBase.jsx";
import { useItineraryBuild } from "./hooks/useItineraryBuild";

const ItineraryBuild = () => {
  const {
    itineraryId,
    fetchData,
    postAccommodation,
    updateAccommodation,
    postActivity,
    updateActivity,
    postTransport,
    updateTransport,
    postInsurance,
    updateInsurance,
    postFlight,
    updateFlight,
    postPackageTermsUpdate,
    postImageUpload,
    postCoverImageUpload,
    postDayInfoUpdate,
  } = useItineraryBuild();

  return (
    <BuildBase
      dataId={itineraryId}
      fetchData={fetchData}
      services={{
        postAccommodation,
        updateAccommodation,
        postActivity,
        updateActivity,
        postTransport,
        updateTransport,
        postInsurance,
        updateInsurance,
        postFlight,
        updateFlight,
      }}
      postPackageTermsUpdate={postPackageTermsUpdate}
      postImageUpload={postImageUpload}
      postCoverImageUpload={postCoverImageUpload}
      postDayInfoUpdate={postDayInfoUpdate}
      EditComponent={EditItinerary}
    />
  );
};

export default ItineraryBuild;
