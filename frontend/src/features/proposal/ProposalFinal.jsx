// features/queries/ProposalFinal.jsx
import FinalBase from "../../components/shared/FinalBase.jsx";
import { useProposalFinal } from "./hooks/useProposalFinal";

const ProposalFinal = () => {
  const { user, itinerariesDetails, dayWiseBuildItems } = useProposalFinal();

  return (
    <FinalBase
      data={itinerariesDetails}
      user={user}
      dayWiseBuildItems={dayWiseBuildItems}
    />
  );
};

export default ProposalFinal;
