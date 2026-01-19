// features/itineraries/ItineraryPrice.jsx
import PriceBase from "../../components/shared/PriceBase.jsx";
import { EditItineraryPrice } from "../../components/subComponents/ItineraryBuildForms/EditInineraryPrice.jsx";
import { useItineraryPrice } from "./hooks/useItineraryPrice";

const ItineraryPrice = () => {
  const {
    itineraryId,
    fetchItineraryData,
    updateAccommodationPrice,
    updateActivityPrice,
    updateTransportPrice,
    updateInsurancePrice,
    updateFlightPrice,
    updateTaxAndDiscount,
    updateExtraMarkup,
  } = useItineraryPrice();

  return (
    <PriceBase
      fetchItineraryData={fetchItineraryData}
      dataId={itineraryId}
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

export default ItineraryPrice;
