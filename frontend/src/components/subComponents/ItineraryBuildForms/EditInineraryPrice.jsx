import ModalContainer from "../../../components/ui/ModalContainer";
import EditAccommodationPrice from "../itineraryPriceForms/EditAccommodationPrice";
import EditActivityPrice from "../itineraryPriceForms/EditActivityPrice";
import EditFlightPrice from "../itineraryPriceForms/EditFlightPrice";
import EditInsurancePrice from "../itineraryPriceForms/EditInsurancePrice";
import EditTransportPrice from "../itineraryPriceForms/EditTransportPrice";

const EditItineraryPrice = ({
  defaultData = {},
  onClose,
  category,
  services,
  onSubmitSuccess,
}) => {
  return (
    <ModalContainer>
      {category === "accommodation" && (
        <EditAccommodationPrice
          onClose={onClose}
          defaultData={defaultData}
          updateAccommodationPrice={services.updateAccommodationPrice}
          onSubmitSuccess={onSubmitSuccess}
        />
      )}
      {category === "activity" && (
        <EditActivityPrice
          onClose={onClose}
          defaultData={defaultData}
          updateActivityPrice={services.updateActivityPrice}
          onSubmitSuccess={onSubmitSuccess}
        />
      )}
      {category === "transport" && (
        <EditTransportPrice
          onClose={onClose}
          defaultData={defaultData}
          updateTransportPrice={services.updateTransportPrice}
          onSubmitSuccess={onSubmitSuccess}
        />
      )}
      {category === "insurance" && (
        <EditInsurancePrice
          onClose={onClose}
          defaultData={defaultData}
          updateInsurancePrice={services.updateInsurancePrice}
          onSubmitSuccess={onSubmitSuccess}
        />
      )}
      {category === "flight" && (
        <EditFlightPrice
          onClose={onClose}
          defaultData={defaultData}
          updateFlightPrice={services.updateFlightPrice}
          onSubmitSuccess={onSubmitSuccess}
        />
      )}
    </ModalContainer>
  );
};

export { EditItineraryPrice };
