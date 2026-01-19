// features/queries/ProposalBuild.jsx
import BuildBase from "../../components/shared/BuildBase.jsx";
import EditItinerary from "../../components/subComponents/ItineraryBuildForms/EditItineraryForm/EditItinerary.jsx";
import { useProposalBuild } from "./hooks/useProposalBuild";

const ProposalBuild = () => {
  const {
    proposalId,
    queryId,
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
  } = useProposalBuild();

  return (
    <BuildBase
      dataId={proposalId}
      queryId={queryId}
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

export default ProposalBuild;
