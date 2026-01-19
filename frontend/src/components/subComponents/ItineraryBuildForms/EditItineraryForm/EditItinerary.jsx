import Button from "../../../ui/Button";
import ModalContainer from "../../../ui/ModalContainer";

import Selector from "../../../ui/Selector";
import Editor from "../../../majorComponent/Editor";
import InputBox from "../../../ui/InputBox";

import EditAccommodationForm from "../FormComponents/EditAccommodationForm";
import EditActivityForm from "../FormComponents/EditActivityForm";
import EditTransportationForm from "../FormComponents/EditTransportationForm";
import EditInsuranceForm from "../FormComponents/EditInsuranceForm";
import EditFlightForm from "../FormComponents/EditFlightForm";

const EditItitnerary = ({
  onClose,
  destinations,
  defaultData,
  selectedDate,
  itineraryDetails,
  services,
  fetchItinerary,
}) => {
  return (
    <ModalContainer>
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px]">
        <div className="flex flex-row justify-between items-center">
          <h1 className="text-lg font-semibold uppercase">
            {defaultData?.service}
          </h1>
          <Button onClick={() => onClose()}>X</Button>
        </div>

        {defaultData?.service == "accommodation" && (
          <EditAccommodationForm
            defaultData={defaultData}
            destinations={destinations}
            itineraryDetails={itineraryDetails}
            selectedDate={selectedDate}
            updateAccommodation={services.updateAccommodation}
            onClose={onClose}
            fetchItinerary={fetchItinerary}
          />
        )}

        {defaultData?.service == "activity" && (
          <EditActivityForm
            defaultData={defaultData}
            destinations={destinations}
            selectedDate={selectedDate}
            updateActivity={services.updateActivity}
            onClose={onClose}
            fetchItinerary={fetchItinerary}
          />
        )}

        {defaultData?.service == "transport" && (
          <EditTransportationForm
            defaultData={defaultData}
            destinations={destinations}
            selectedDate={selectedDate}
            updateTransport={services.updateTransport}
            onClose={onClose}
            fetchItinerary={fetchItinerary}
          />
        )}

        {defaultData?.service == "insurance" && (
          <EditInsuranceForm
            defaultData={defaultData}
            destinations={destinations}
            selectedDate={selectedDate}
            updateInsurance={services.updateInsurance}
            onClose={onClose}
            fetchItinerary={fetchItinerary}
          />
        )}

        {defaultData?.service == "flight" && (
          <EditFlightForm
            defaultData={defaultData}
            destinations={destinations}
            selectedDate={selectedDate}
            updateFlight={services.updateFlight}
            onClose={onClose}
            fetchItinerary={fetchItinerary}
          />
        )}
      </div>
    </ModalContainer>
  );
};

export default EditItitnerary;
