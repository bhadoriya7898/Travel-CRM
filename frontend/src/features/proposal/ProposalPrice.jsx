// features/queries/ProposalPrice.jsx
import PriceBase from "../../components/shared/PriceBase.jsx";
import { EditItineraryPrice } from "../../components/subComponents/ItineraryBuildForms/EditInineraryPrice.jsx";
import { useProposalPrice } from "./hooks/useProposalPrice";

const ProposalPrice = () => {
  const {
    proposalId,
    queryId,
    fetchItineraryData,
    updateAccommodationPrice,
    updateActivityPrice,
    updateTransportPrice,
    updateInsurancePrice,
    updateFlightPrice,
    updateTaxAndDiscount,
    updateExtraMarkup,
  } = useProposalPrice();

  return (
    <PriceBase
      fetchItineraryData={fetchItineraryData}
      dataId={proposalId}
      queryId={queryId}
      services={{
        updateAccommodationPrice,
        updateActivityPrice,
        updateTransportPrice,
        updateInsurancePrice,
        updateFlightPrice,
        updateTaxAndDiscount,
        updateExtraMarkup,
      }}
      EditPriceComponent={EditItineraryPrice}
    />
  );
};

export default ProposalPrice;
