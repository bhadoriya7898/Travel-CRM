import { useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import ModalContainer from "../ui/ModalContainer";
import Button from "../ui/Button";

const ExcelUpload = ({ branch, onChange, refetchDetails, uploadPath }) => {
  const [excel, setExcel] = useState(null);

  const [loading, setLoding] = useState(false);

  const handleExcelChange = (file) => {
    setExcel(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoding(true);
    try {
      //  const res = await axiosInstance.post(`/admin-settings/hotel/create/excel/${branch}`, { excel }, { headers: { "Content-Type": "multipart/form-data" } })
      const res = await axiosInstance.post(
        `${uploadPath}${branch}`,
        { excel },
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      console.log(`this is hotel response ${res}`);
      onChange();
      refetchDetails();
    } catch (error) {
      console.error(error);
    } finally {
      setLoding(false);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit}
        action=""
        className="flex flex-col bg-white gap-[15px] p-5 rounded-[20px] bprder-2"
      >
        <span className="flex flex-row justify-between w-full items-center">
          <h1 className="font-semibold text-[20px]">Import Your Data</h1>
          <Button onClick={onChange}>X</Button>
        </span>
        <input
          type="file"
          onChange={(e) => handleExcelChange(e.target.files[0])}
        />
        <Button
          loading={loading}
          className="bg-primary text-white"
          type="submit"
        >
          Submit
        </Button>
      </form>
    </ModalContainer>
  );
};

export default ExcelUpload;
