import { useState } from "react";
import axiosInstance from "../../../../utils/axiosInstance";
import Button from "../../../../components/ui/Button";
import ModalContainer from "../../../../components/ui/ModalContainer";
import { PiExportBold } from "react-icons/pi";

const ExportProposalItineraryModal = ({ onChange, proposalId, queryId }) => {
  const [withPriceLoading, setWithPriceLoading] = useState(false);
  const [withoutPriceLoading, setWithoutPriceLoading] = useState(false);

  const onExport = async (hidePrice) => {
    try {
      if (hidePrice) {
        setWithoutPriceLoading(true);
      } else {
        setWithPriceLoading(true);
      }
      const res = await axiosInstance.post(
        `query/${queryId}/proposals/${proposalId}/export/pdf`,
        { hidePrice },
        { responseType: "blob" }
      );
      const file = new Blob([res.data], { type: "application/pdf" });
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      if (hidePrice) {
        setWithoutPriceLoading(false);
      } else {
        setWithPriceLoading(false);
      }
    }
  };

  return (
    <ModalContainer>
      <div className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px]">
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary inline-flex items-center gap-[10px]">
            <PiExportBold /> Export
          </h1>
          <Button onClick={() => onChange()}>X</Button>
        </div>

        <div className="flex flex-col gap-[10px]">
          <button
            onClick={() => onExport(false)}
            className="w-full p-[10px] rounded-[10px] border-1 border-dashed border-border-color font-bold"
            disabled={withPriceLoading}
          >
            {withPriceLoading ? "Loading..." : "Export With Price "}
          </button>
          <button
            onClick={() => onExport(true)}
            disabled={withoutPriceLoading}
            className="w-full p-[10px] rounded-[10px] border-1 border-dashed border-border-color font-bold"
          >
            {withoutPriceLoading ? "Loading..." : "Export Without Price "}
          </button>
        </div>
      </div>
    </ModalContainer>
  );
};

export default ExportProposalItineraryModal;
