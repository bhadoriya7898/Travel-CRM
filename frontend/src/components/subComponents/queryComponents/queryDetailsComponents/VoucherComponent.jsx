import { useForm } from "react-hook-form";
import Button from "../../../ui/Button";
import TextAreaBox from "../../../ui/TextAreaBox";
import InputBox from "../../../ui/InputBox";
import Selector from "../../../ui/Selector";
import Editor from "../../../majorComponent/Editor";
import ModalContainer from "../../../ui/ModalContainer.jsx";
import { useEffect, useMemo, useState } from "react";
import { daysFromDate } from "../../../../utils/daysFromDate.js";
import axiosInstance from "../../../../utils/axiosInstance.js";
import { toast } from "react-toastify";
import formatDate from "../../../../utils/formateDate.js";
import { CiFileOn } from "react-icons/ci";

const AddVoucher = ({
  onClose,
  queryDetails,
  defaultData,
  hotels = [],
  suppliers = [],
  mealPlans = [],
  roomTypes,
  transferModes,
}) => {
  const {
    register,
    control,
    setValue,
    getValues,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm();

  const accommodations = queryDetails?.postSalesSupplier?.accommodation || [];

  // Create dropdown options (label = hotel name, value = _id)
  const hotelOptions = useMemo(() => {
    return accommodations.map((acc) => ({
      label: acc?.name || "Unnamed Hotel",
      value: acc?._id,
    }));
  }, [accommodations]);

  // Watch selected hotel ID
  const selectedHotelId = watch("hotel");
  console.log(queryDetails);

  useEffect(() => {
    setValue("confirmationNo", queryDetails?.count);
    const fullName = `${queryDetails?.firstName || ""} ${
      queryDetails?.lastName || ""
    }`.trim();
    setValue("leadPaxName", fullName);
    setValue(
      "title",
      `Dear Mr. Pratyush 
Thank you for choosing Tripocio!
We are delighted to confirm your reservation as follows:`
    );
  }, [queryDetails]);
  // When user selects a hotel, prefill the fields
  useEffect(() => {
    if (!selectedHotelId) return;
    const selectedHotel = accommodations.find(
      (acc) => acc._id === selectedHotelId
    );
    if (selectedHotel) {
      // Prefill relevant fields
      setValue(
        "supplier",
        `${selectedHotel?.supplier?.firstName || ""} ${
          selectedHotel?.supplier?.lastName || ""
        }` || ""
      );
      const a = daysFromDate(
        selectedHotel?.checkInDate,
        selectedHotel?.checkOutDate
      );
      console.log(a);
      // setValue("destination", selectedHotel?.destination || "");
      setValue("checkInDate", selectedHotel?.checkInDate || "");
      setValue("checkOutDate", selectedHotel?.checkOutDate || "");
      setValue(
        "nights",
        daysFromDate(selectedHotel?.checkInDate, selectedHotel?.checkOutDate) -
          1 || 0
      );
      // setValue("totalNoOfRooms", selectedHotel?.totalRooms || 1);
      setValue(
        "noOfPax",
        queryDetails?.adult + queryDetails?.child + queryDetails?.infant || ""
      );
      setValue("roomType", selectedHotel?.roomName || "");
      setValue("mealPlan", selectedHotel?.mealName || "");
      setValue("transferMode", selectedHotel?.transferMode || "");
      setValue("destination", selectedHotel?.destination || "");
      setValue(
        "terms",
        queryDetails?.proposals
          ?.find(({ confirmed }) => confirmed)
          ?.itinerary?.packageTerms?.find(
            ({ title }) => title == "inclusionAndExclusion"
          )?.description || ""
      );

      document.getElementById(
        "terms"
      ).innerHTML = `<h1 class="font-semibold text-[16px] my-[10px] text-text-primary">
Inclusions & Exclusions </h1> ${
        queryDetails?.proposals
          ?.find(({ confirmed }) => confirmed)
          ?.itinerary?.packageTerms?.find(
            ({ title }) => title == "inclusionAndExclusion"
          )?.description || ""
      }`;
    }
  }, [selectedHotelId, accommodations, setValue]);

  // console.log(queryDetails.postSalesSupplier.accommodation)
  const onFormSubmit = async (data) => {
    const selectedHotel = accommodations.find((acc) => acc._id === data.hotel);
    console.log(selectedHotel.supplier);
    const transportIds = Array.isArray(data.transports)
      ? data.transports
      : data.transports
      ? [data.transports]
      : [];

    const selectedTransports = queryDetails.postSalesSupplier.transport.filter(
      (t) => transportIds.includes(t._id)
    );

    const payload = {
      ...data,
      totalRooms: Number(data?.totalRooms),
      hotel: selectedHotel,
      noOfPax: Number(data?.noOfPax),
      supplier: selectedHotel?.supplier || {},
      transports: selectedTransports,
      // transports:
      //   typeof data.transports === "string"
      //     ? Array(data.transports)
      //     : data.transports,
      _id: queryDetails?._id,
    };

    try {
      const res = await axiosInstance.post(`query/voucher/create`, payload);
      toast.success(res.data.message);
    } catch (error) {
      console.error(error);
    }

    console.log(payload);
  };

  return (
    <ModalContainer>
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px] min-w-[700px]">
        <span className="flex flex-row justify-between items-center">
          <h2 className="text-2xl font-semibold">Add Voucher</h2>
          <Button onClick={onClose}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[20px]"
        >
          <TextAreaBox id={"title"} register={register} />
          <InputBox
            id="confirmationNo"
            label="Confirmation No"
            register={register}
            type="number"
            placeholder="Confirmation No"
            className={"w-full"}
          />
          <InputBox
            id="supplier"
            label="Supplier"
            register={register}
            type="text"
            placeholder="Supplier "
            className={"w-full"}
            isfrezz
          />

          <Selector
            control={control}
            id="hotel"
            label="Hotel"
            register={register}
            setValue={setValue}
            options={hotelOptions}
            className="w-full"
          />

          <InputBox
            id="destination"
            label="Destination"
            register={register}
            type="text"
            placeholder="Destination"
            className="w-full"
          />
          <InputBox
            id="leadPaxName"
            label="Lead Pax Name"
            register={register}
            type="text"
            placeholder="Lead Pax Name"
            className="w-full"
          />
          <InputBox
            id="checkInDate"
            label="Check In"
            register={register}
            type="date"
            className="w-full"
            isfrezz
          />
          <InputBox
            id="checkOutDate"
            label="Check Out"
            register={register}
            type="date"
            className="w-full"
            isfrezz
          />
          <InputBox
            id="nights"
            label="Nights"
            register={register}
            type="number"
            className="w-full"
            min={0}
            isfrezz
          />
          <InputBox
            id="totalRooms"
            label="Total No. Of Rooms"
            register={register}
            type="number"
            className="w-full"
            min={0}
          />
          <InputBox
            id="roomType"
            label="Room Type"
            register={register}
            type="text"
            className="w-full"
            min={0}
            // isfrezz
          />

          <InputBox
            id="noOfPax"
            label="No. of Pax"
            register={register}
            type="number"
            min={0}
            className="w-full"
          />

          <InputBox
            id="transferMode"
            label="Transfer Mode"
            register={register}
            type="text"
            className="w-full"
          />

          <InputBox
            id="mealPlan"
            label="Meal Plan"
            register={register}
            type="text"
            className="w-full"
          />

          <Editor control={control} id="remarks" title="Remarks" />

          {/* Inclusions / Exclusions Section */}
          <div className="flex flex-col gap-[10px]">
            <label className="font-bold">Inclusions</label>
            {/* Map checkboxes or lists as needed */}
            {queryDetails?.postSalesSupplier?.transport.map((transport) => (
              <label
                key={transport?._id}
                className="inline-flex items-center gap-[4px] mt-[5px]"
              >
                <input
                  key={transport?._id}
                  className="  accent-primary "
                  type="checkbox"
                  value={transport?._id}
                  {...register("transports")}
                />

                {transport.name}
              </label>
            ))}
          </div>
          <div className="flex flex-col gap-[10px]">
            <label className="font-bold">Terms</label>
            <div id="terms">{/* {getValues("terms")} */}</div>

            {/* <Editor
              control={control}
              id="terms"
              title="Inclusions & Exclusions"
            /> */}
          </div>

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white"
            >
              Save Voucher
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const EditVoucher = ({ onClose, queryDetails, voucherData = {} }) => {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm();

  const accommodations = queryDetails?.postSalesSupplier?.accommodation || [];
  const transportOptions = queryDetails?.postSalesSupplier?.transport || [];

  // Map hotel options
  const hotelOptions = useMemo(() => {
    return accommodations.map((acc) => ({
      label: acc?.name || "Unnamed Hotel",
      value: acc?._id,
    }));
  }, [accommodations]);

  // Watch selected hotel
  const selectedHotelId = watch("hotel");

  // Prefill form with existing voucher data
  useEffect(() => {
    if (!voucherData) return;

    Object.keys(voucherData).forEach((key) => {
      if (voucherData[key] !== undefined) {
        setValue(key, voucherData[key]);
      }
    });
    console.log(voucherData);

    setValue("hotel", voucherData?.hotel?._id);
    // Set checked transports
    if (voucherData.transports?.length) {
      setValue(
        "transports",
        voucherData.transports.map((t) => t._id)
      );
    }
  }, [voucherData, setValue]);

  // When hotel is changed
  useEffect(() => {
    if (!selectedHotelId) return;
    const selectedHotel = accommodations.find(
      (acc) => acc._id === selectedHotelId
    );
    if (selectedHotel) {
      setValue(
        "supplier",
        `${selectedHotel?.supplier?.firstName || ""} ${
          selectedHotel?.supplier?.lastName || ""
        }`
      );
      setValue("checkInDate", selectedHotel?.checkInDate || "");
      setValue("checkOutDate", selectedHotel?.checkOutDate || "");
      setValue(
        "nights",
        daysFromDate(selectedHotel?.checkInDate, selectedHotel?.checkOutDate) -
          1 || 0
      );
      setValue("roomType", selectedHotel?.roomName || "");
      setValue("mealPlan", selectedHotel?.mealName || "");
      setValue("transferMode", selectedHotel?.transferMode || "");
      setValue("destination", selectedHotel?.destination || "");
    }
  }, [selectedHotelId, accommodations, setValue]);

  // Handle form submit
  const onFormSubmit = async (data) => {
    const selectedHotel = accommodations.find((acc) => acc._id === data.hotel);
    const transportIds = Array.isArray(data.transports)
      ? data.transports
      : data.transports
      ? [data.transports]
      : [];

    const selectedTransports = transportOptions.filter((t) =>
      transportIds.includes(t._id)
    );

    const payload = {
      ...data,
      totalRooms: Number(data?.totalRooms),
      hotel: selectedHotel,
      supplier: selectedHotel?.supplier || {},
      transports: selectedTransports,
      _id: queryDetails?._id,
      voucherId: voucherData?._id,
    };

    try {
      const res = await axiosInstance.post(`query/voucher/update`, payload);
      toast.success(res.data.message || "Voucher updated successfully!");
      onClose?.();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to update voucher");
    }
  };

  return (
    <ModalContainer>
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px] min-w-[700px]">
        <span className="flex flex-row justify-between items-center">
          <h2 className="text-2xl font-semibold">Edit Voucher</h2>
          <Button onClick={onClose}>X</Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-[20px]"
        >
          <TextAreaBox id={"title"} register={register} />
          <InputBox
            id="confirmationNo"
            label="Confirmation No"
            register={register}
            type="number"
            placeholder="Confirmation No"
            className={"w-full"}
          />
          <InputBox
            id="supplier"
            label="Supplier"
            register={register}
            type="text"
            placeholder="Supplier "
            className={"w-full"}
            isfrezz
          />

          <Selector
            control={control}
            id="hotel"
            label="Hotel"
            register={register}
            setValue={setValue}
            options={hotelOptions}
            className="w-full"
          />

          <InputBox
            id="destination"
            label="Destination"
            register={register}
            type="text"
            placeholder="Destination"
            className="w-full"
          />
          <InputBox
            id="leadPaxName"
            label="Lead Pax Name"
            register={register}
            type="text"
            placeholder="Lead Pax Name"
            className="w-full"
          />
          <InputBox
            id="checkInDate"
            label="Check In"
            register={register}
            type="date"
            className="w-full"
          />
          <InputBox
            id="checkOutDate"
            label="Check Out"
            register={register}
            type="date"
            className="w-full"
          />
          <InputBox
            id="nights"
            label="Nights"
            register={register}
            type="number"
            className="w-full"
            min={0}
          />
          <InputBox
            id="totalRooms"
            label="Total No. Of Rooms"
            register={register}
            type="number"
            className="w-full"
            min={0}
          />
          <InputBox
            id="roomType"
            label="Room Type"
            register={register}
            type="text"
            className="w-full"
          />
          <InputBox
            id="noOfPax"
            label="No. of Pax"
            register={register}
            type="number"
            className="w-full"
          />
          <InputBox
            id="transferMode"
            label="Transfer Mode"
            register={register}
            type="text"
            className="w-full"
          />
          <InputBox
            id="mealPlan"
            label="Meal Plan"
            register={register}
            type="text"
            className="w-full"
          />

          <Editor control={control} id="remarks" title="Remarks" />

          <div className="flex flex-col gap-[10px]">
            <label className="font-bold">Inclusions</label>
            {transportOptions.map((transport) => (
              <label
                key={transport._id}
                className="inline-flex items-center gap-[4px] mt-[5px]"
              >
                <input
                  className="accent-primary"
                  type="checkbox"
                  value={transport._id}
                  {...register("transports")}
                  defaultChecked={voucherData?.transports?.some(
                    (t) => t._id === transport._id
                  )}
                />
                {transport.name}
              </label>
            ))}
          </div>

          <div className="flex justify-end">
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white"
            >
              Update Voucher
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const ViewVoucher = ({ onClose, voucher }) => {
  if (!voucher) return null;

  const handlePrint = () => {
    window.print();
  };

  console.log(voucher);
  return (
    <ModalContainer id="print-section" className="voucher-content">
      <div className="flex flex-col gap-[20px] bg-white p-[20px] rounded-[20px] min-w-[700px] max-h-[90vh] overflow-y-auto  ">
        {/* Header */}
        <span className="flex flex-row justify-between items-center">
          <h2 className="text-2xl font-semibold">View Voucher</h2>
          <Button onClick={onClose}> X</Button>
        </span>

        {/* Title */}
        <div className="text-center mb-[10px]">
          <h3 className="font-semibold underline text-lg">
            RESERVATION VOUCHER
          </h3>
        </div>

        {/* Greeting / Intro */}
        <p className="text-sm leading-relaxed text-gray-700">
          {voucher?.title}
        </p>

        {/* Voucher Details */}
        <div className="grid grid-cols-2 gap-y-[8px] mt-[10px] text-sm">
          <VoucherField
            label="Confirmation No"
            value={voucher?.confirmationNo}
          />
          <VoucherField
            label="Supplier"
            value={
              `${voucher?.supplier?.firstName} ${voucher?.supplier?.lastName}` ||
              "-"
            }
          />

          <VoucherField label="Hotel" value={voucher?.hotel?.name || "-"} />
          <VoucherField
            label="Destination"
            value={voucher?.destination || "-"}
          />

          <VoucherField
            label="Lead Pax Name"
            value={voucher?.leadPaxName || "-"}
          />
          <VoucherField label="Check In" value={voucher?.checkInDate || "-"} />

          <VoucherField
            label="Check Out"
            value={voucher?.checkOutDate || "-"}
          />
          <VoucherField label="Nights" value={voucher?.nights || "-"} />

          <VoucherField
            label="Total No. Of Rooms"
            value={voucher?.totalRooms || "-"}
          />
          <VoucherField label="Room Type" value={voucher?.roomType || "-"} />

          <VoucherField label="No. of Pax" value={voucher?.noOfPax || "-"} />
          <VoucherField
            label="Transfer Mode"
            value={voucher?.transferMode || "-"}
          />

          <VoucherField label="Meal Plan" value={voucher?.mealPlan || "-"} />
          <VoucherField label="Remarks" value={voucher?.remarks || "-"} />
        </div>

        {/* Transports Section */}
        {voucher?.transports?.length > 0 && (
          <div className="mt-[20px]">
            <h4 className="font-semibold mb-[8px]">Transports Included:</h4>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {voucher.transports.map((t, idx) => (
                <li key={idx}>{t?.name || "Unnamed Transport"}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Terms */}
        {voucher?.terms && (
          <div className="mt-[20px]">
            <h4 className="font-semibold mb-[8px]">Inclusions & Exclusions:</h4>
            <div
              className="text-sm text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: voucher.terms }}
            ></div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-[20px] border-t pt-[10px] text-xs text-gray-500 italic">
          Thank you for booking with us!
        </div>

        <div className="flex justify-end gap-[10px]">
          <Button className="bg-primary text-white" onClick={handlePrint}>
            Print{" "}
          </Button>
          <Button className="bg-primary text-white">Send Mail </Button>
        </div>
      </div>
    </ModalContainer>
  );
};

// Helper component for consistent label/value rendering
const VoucherField = ({ label, value }) => (
  <div>
    <span className="font-semibold text-gray-800">{label}:</span>{" "}
    <span className="text-gray-700">{value || "-"}</span>
  </div>
);

const VoucherSection = ({ queryDetails, refetchQueryDetails }) => {
  const {
    register,
    formState: { isSubmitting },
  } = useForm();

  const [addVoucher, setAddVoucher] = useState(false);
  const [editVoucher, setEditVoucher] = useState(false);
  const [viewVoucher, setViewVoucher] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState({});

  return (
    <div className="w-full flex flex-col gap-[20px]">
      {/* <h1 className="font-outfit font-bold text-[20px]">Voucher</h1> */}
      <div className="flex flex-row justify-between flex-wrap gap-[20px]">
        <h1 className="font-outfit font-bold text-[20px]">
          Customer/Query Details
        </h1>
        <Button className="bg-primary text-white">View Proposal</Button>
      </div>

      {/* Customer Details Div */}
      <div className="bg-secondery flex rounded-[15px]  p-[10px] gap-[40px] flex-col">
        <h1 className="font-outfit font-bold text-[20px]">
          Customer Information
        </h1>
        <div className="flex flex-row flex-wrap justify-between">
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Customer Name
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.firstName} {queryDetails?.lastName}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Enquriy Id
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.count}
            </h1>
          </div>{" "}
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Enquriy For
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              ---
            </h1>
          </div>
        </div>
      </div>

      {/* Query Information Div */}
      <div className="bg-secondery flex rounded-[15px]  p-[10px] gap-[40px] flex-col">
        <h1 className="font-outfit font-bold text-[20px]">Query Details</h1>

        <div className="flex flex-row flex-wrap justify-between">
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Check In
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {formatDate(queryDetails?.fromDate)}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Check Out
            </h1>

            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {formatDate(queryDetails?.toDate)}
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Nights
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              4
            </h1>
          </div>
        </div>

        <div className="flex flex-row flex-wrap justify-between">
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              From City
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              Dubai
            </h1>
          </div>
          <div className="flex flex-col ">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Destination
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              8965860734
            </h1>
          </div>
          <div className="flex flex-col">
            <h1 className="font-inter font-normal text-[15px] text-text-secondary">
              Total Pax
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              2 Adult-1 Child
            </h1>
          </div>
        </div>
      </div>

      <div className="flex justify-between w-full">
        <h1 className="font-outfit font-bold text-[20px]">Voucher</h1>
        <Button
          onClick={() => setAddVoucher(true)}
          className="bg-primary text-white"
        >
          + Create New Voucher
        </Button>
      </div>

      <div className="flex flex-col gap-[10px]">
        {queryDetails?.vouchers.map((voucher) => (
          <div className="flex border-1 p-2 border-border-color rounded-[20px] w-full justify-between">
            <div className="flex h-full flex-row gap-[10px]">
              <div className="h-full">
                <CiFileOn size={40} className="h-[50px]" />
              </div>

              <div>
                <h3>Voucher - {formatDate(voucher?.createdAt)}</h3>
                <h1>ID : {voucher?.count}</h1>
              </div>
            </div>

            <div className="flex flex-row flex-wrap gap-[20px]">
              <Button
                onClick={() => {
                  setViewVoucher(true);
                  setSelectedVoucher(voucher);
                }}
                className="bg-primary text-white"
              >
                View
              </Button>
              <Button
                onClick={() => {
                  setEditVoucher(true);
                  setSelectedVoucher(voucher);
                }}
              >
                Edit
              </Button>
            </div>
          </div>
        ))}
      </div>

      {addVoucher && (
        <AddVoucher
          onClose={() => setAddVoucher(false)}
          queryDetails={queryDetails}
          defaultData={{}}
          hotels={[]}
          suppliers={[]}
          mealPlans={[]}
          roomTypes={[]}
          transferModes={[]}
        />
      )}

      {editVoucher && (
        <EditVoucher
          onClose={() => setEditVoucher(false)}
          queryDetails={queryDetails}
          voucherData={selectedVoucher} // pass full voucher object here
        />
      )}
      {viewVoucher && (
        <ViewVoucher
          onClose={() => setViewVoucher(false)}
          queryDetails={queryDetails}
          voucher={selectedVoucher} // pass full voucher object here
        />
      )}
    </div>
  );
};

export default VoucherSection;
