import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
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
import { useNavigate } from "react-router-dom";
import { BuildBanner, logo } from "../../../../assets/images";
const AddVoucher = ({
  onClose,
  queryDetails,
  refetchQueryDetails,
  defaultData,
  hotels = [],
  suppliers = [],
  mealPlans = [],
  roomTypes,
  transferModes,
}) => {
  const { user } = useSelector((state) => state.auth);
  // ... (inside AddVoucher)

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

  const [roomTypesData, setRoomTypesData] = useState([]);
  const [mealPlansData, setMealPlansData] = useState([]);
  const [destinationsData, setDestinationsData] = useState([]);

  useEffect(() => {
    setValue("confirmationNo", queryDetails?.count);
    const fullName = `${queryDetails?.firstName || ""} ${queryDetails?.lastName || ""
      }`.trim();
    setValue("leadPaxName", fullName);
    const clientName = `${queryDetails?.firstName || ""} ${queryDetails?.lastName || ""}`.trim();

    // Fetch Dropdown Data
    const fetchData = async () => {
      let companyName = user?.companyData?.name || user?.company?.name || user?.branch?.company?.name || "our company";

      try {
        // Fetch dynamic company name from the backend API
        const userRes = await axiosInstance.get("users/me");
        if (userRes.data.success && userRes.data.user?.companyData?.name) {
          companyName = userRes.data.user.companyData.name;
        }
      } catch (error) {
        console.error("Error fetching user profile for company name:", error);
      }

      setValue(
        "title",
        `Dear ${clientName}, Thank you for choosing ${companyName}! We are delighted to confirm your reservation as follows:`
      );
      try {
        const branchId = queryDetails?.branch?._id || queryDetails?.branch;

        // Room Types
        const rtRes = await axiosInstance.get("admin-settings/room-type/get");
        if (rtRes.data.success) {
          setRoomTypesData(rtRes.data.roomTypes.map(rt => ({ label: rt.name, value: rt.name })));
        }

        // Meal Plans
        const mpRes = await axiosInstance.get("admin-settings/meal-plan/get");
        if (mpRes.data.success) {
          setMealPlansData(mpRes.data.mealPlans.map(mp => ({ label: mp.name, value: mp.name })));
        }

        // Destinations
        if (branchId) {
          const destRes = await axiosInstance.get(`admin-settings/destination/get/${branchId}`);
          const allDestinations = destRes?.data?.destinations || [];
          setDestinationsData(allDestinations.map(d => ({ label: d.name, value: d.name })));
        }

      } catch (error) {
        console.error("Error fetching voucher dropdown data:", error);
      }
    };
    fetchData();

  }, [queryDetails]);
  // When user selects a hotel, prefill the fields
  useEffect(() => {
    const selectedHotel = accommodations.find(
      (acc) => acc._id?.toString() === selectedHotelId?.toString()
    );

    if (selectedHotel) {
      // Prefill relevant fields
      setValue(
        "supplier",
        `${selectedHotel?.supplier?.firstName || ""} ${selectedHotel?.supplier?.lastName || ""
        }` || ""
      );
      // const a = daysFromDate(
      //   selectedHotel?.checkInDate,
      //   selectedHotel?.checkOutDate
      // );
      // console.log(a);
      // setValue("destination", selectedHotel?.destination || "");
      setValue(
        "checkInDate",
        selectedHotel?.checkInDate?.split("T")[0] || ""
      );

      setValue(
        "checkOutDate",
        selectedHotel?.checkOutDate?.split("T")[0] || ""
      );

      if (selectedHotel?.checkInDate && selectedHotel?.checkOutDate) {
        const totalDays = daysFromDate(
          selectedHotel.checkInDate,
          selectedHotel.checkOutDate
        );

        const nights = totalDays > 0 ? totalDays - 1 : 0;

        setValue("nights", nights);


      }


      // setValue("totalNoOfRooms", selectedHotel?.totalRooms || 1);
      setValue(
        "noOfPax",
        queryDetails?.adult + queryDetails?.child + queryDetails?.infant || ""
      );
      setValue("roomType", selectedHotel?.roomName || "");
      setValue("mealPlan", selectedHotel?.mealName || "");
      setValue("transferMode", selectedHotel?.transferMode || "");
      setValue("destination", selectedHotel?.destination || "");
      const inclusionTerms =
        queryDetails?.proposals
          ?.find(({ confirmed }) => confirmed)
          ?.itinerary?.packageTerms?.find(
            ({ title }) => title === "inclusionAndExclusion"
          )?.description || "";

      setValue("terms", inclusionTerms);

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
      if (refetchQueryDetails) await refetchQueryDetails();
      onClose();
    } catch (error) {
      console.error(error);
    }

    console.log(payload);
  };

  return (
    <ModalContainer>
      <div
        className="
      w-full
      max-w-[95%]
      sm:max-w-[700px]
      bg-white
      rounded-2xl sm:rounded-[20px]
      p-4 sm:p-6
      flex
      flex-col
      gap-6
      max-h-[90vh]
      overflow-y-auto
      min-w-0
    "
      >
        {/* HEADER */}
        <span className="flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Add Voucher
          </h2>
          <Button type="button" onClick={onClose}>
            X
          </Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-5"
        >
          <TextAreaBox id="title" register={register} />

          <InputBox
            id="confirmationNo"
            label="Confirmation No"
            register={register}
            type="number"
            placeholder="Confirmation No"
            className="w-full"
          />

          <InputBox
            id="supplier"
            label="Supplier"
            register={register}
            type="text"
            placeholder="Supplier"
            className="w-full"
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

          <Selector
            control={control}
            id="destination"
            label="Destination"
            register={register}
            setValue={setValue}
            options={destinationsData}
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

          {/* Dates in 2 columns on desktop */}
          <div className="flex flex-col sm:flex-row gap-4">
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
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <InputBox
              id="nights"
              label="Nights"
              register={register}
              type="number"
              min={0}
              className="w-full"
              isfrezz
            />

            <InputBox
              id="totalRooms"
              label="Total No. Of Rooms"
              register={register}
              type="number"
              min={0}
              className="w-full"
            />
          </div>

          <Selector
            control={control}
            id="roomType"
            label="Room Type"
            register={register}
            setValue={setValue}
            options={roomTypesData}
            className="w-full"
          />

          <InputBox
            id="noOfPax"
            label="No. of Pax"
            register={register}
            type="number"
            min={0}
            className="w-full"
          />

          <Selector
            control={control}
            id="transferMode"
            label="Transfer Mode"
            register={register}
            setValue={setValue}
            options={[
              { label: "SIC", value: "SIC" },
              { label: "PVT", value: "PVT" },
            ]}
            className="w-full"
          />

          <Selector
            control={control}
            id="mealPlan"
            label="Meal Plan"
            register={register}
            setValue={setValue}
            options={mealPlansData}
            className="w-full"
          />

          <Editor control={control} id="remarks" title="Remarks" />

          {/* Inclusions */}
          <div className="flex flex-col gap-2">
            <label className="font-bold">Inclusions</label>

            <div className="flex flex-col gap-2 max-h-[150px] overflow-y-auto pr-1">
              {queryDetails?.postSalesSupplier?.transport?.map((transport) => (
                <label
                  key={transport?._id}
                  className="inline-flex items-center gap-2 text-sm"
                >
                  <input
                    className="accent-primary"
                    type="checkbox"
                    value={transport?._id}
                    {...register("transports")}
                  />
                  {transport.name}
                </label>
              ))}
            </div>
          </div>

          {/* Terms */}
          <div className="flex flex-col gap-2">
            <label className="font-bold">Terms</label>

            {getValues("terms") && (
              <div
                className="text-sm text-gray-700 leading-relaxed max-h-[150px] overflow-y-auto p-2 border rounded"
                dangerouslySetInnerHTML={{ __html: getValues("terms") }}
              />
            )}
          </div>

          {/* FOOTER */}
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white w-full sm:w-auto"
            >
              Save Voucher
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const EditVoucher = ({ onClose, queryDetails, refetchQueryDetails, voucherData = {} }) => {
  // ...
  // ...

  // ...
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

  const [roomTypesData, setRoomTypesData] = useState([]);
  const [mealPlansData, setMealPlansData] = useState([]);
  const [destinationsData, setDestinationsData] = useState([]);

  useEffect(() => {
    // Fetch Dropdown Data
    const fetchData = async () => {
      try {
        const branchId = queryDetails?.branch?._id || queryDetails?.branch;

        // Room Types
        const rtRes = await axiosInstance.get("admin-settings/room-type/get");
        if (rtRes.data.success) {
          setRoomTypesData(rtRes.data.roomTypes.map(rt => ({ label: rt.name, value: rt.name })));
        }

        // Meal Plans
        const mpRes = await axiosInstance.get("admin-settings/meal-plan/get");
        if (mpRes.data.success) {
          setMealPlansData(mpRes.data.mealPlans.map(mp => ({ label: mp.name, value: mp.name })));
        }

        // Destinations
        if (branchId) {
          const destRes = await axiosInstance.get(`admin-settings/destination/get/${branchId}`);
          const allDestinations = destRes?.data?.destinations || [];
          setDestinationsData(allDestinations.map(d => ({ label: d.name, value: d.name })));
        }

      } catch (error) {
        console.error("Error fetching voucher dropdown data:", error);
      }
    };
    fetchData();
  }, [queryDetails]);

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
        `${selectedHotel?.supplier?.firstName || ""} ${selectedHotel?.supplier?.lastName || ""
        }`
      );
      if (selectedHotel?.checkInDate && selectedHotel?.checkOutDate) {
        const totalDays = daysFromDate(
          selectedHotel.checkInDate,
          selectedHotel.checkOutDate
        );
        setValue("nights", Math.max(totalDays - 1, 0));
      }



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

    const selectedTransports =
      queryDetails?.postSalesSupplier?.transport?.filter((t) =>
        transportIds.includes(t._id)
      ) || [];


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
      <div
        className="
      w-full
      max-w-[95%]
      sm:max-w-[700px]
      bg-white
      rounded-2xl sm:rounded-[20px]
      p-4 sm:p-6
      flex
      flex-col
      gap-6
      max-h-[90vh]
      overflow-y-auto
      min-w-0
    "
      >
        {/* HEADER */}
        <span className="flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Edit Voucher
          </h2>
          <Button type="button" onClick={onClose}>
            X
          </Button>
        </span>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-5"
        >
          <TextAreaBox id="title" register={register} />

          <InputBox
            id="confirmationNo"
            label="Confirmation No"
            register={register}
            type="number"
            placeholder="Confirmation No"
            className="w-full"
          />

          <InputBox
            id="supplier"
            label="Supplier"
            register={register}
            type="text"
            placeholder="Supplier"
            className="w-full"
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

          <Selector
            control={control}
            id="destination"
            label="Destination"
            register={register}
            setValue={setValue}
            options={destinationsData}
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

          {/* Dates in 2 columns on desktop */}
          <div className="flex flex-col sm:flex-row gap-4">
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
          </div>

          {/* Nights / Rooms */}
          <div className="flex flex-col sm:flex-row gap-4">
            <InputBox
              id="nights"
              label="Nights"
              register={register}
              type="number"
              min={0}
              className="w-full"
            />

            <InputBox
              id="totalRooms"
              label="Total No. Of Rooms"
              register={register}
              type="number"
              min={0}
              className="w-full"
            />
          </div>

          <Selector
            control={control}
            id="roomType"
            label="Room Type"
            register={register}
            setValue={setValue}
            options={roomTypesData}
            className="w-full"
          />

          <InputBox
            id="noOfPax"
            label="No. of Pax"
            register={register}
            type="number"
            className="w-full"
          />

          <Selector
            control={control}
            id="transferMode"
            label="Transfer Mode"
            register={register}
            setValue={setValue}
            options={[
              { label: "SIC", value: "SIC" },
              { label: "PVT", value: "PVT" },
            ]}
            className="w-full"
          />

          <Selector
            control={control}
            id="mealPlan"
            label="Meal Plan"
            register={register}
            setValue={setValue}
            options={mealPlansData}
            className="w-full"
          />

          <Editor control={control} id="remarks" title="Remarks" />

          {/* Inclusions */}
          <div className="flex flex-col gap-3">
            <label className="font-bold">Inclusions</label>

            <div className="flex flex-col gap-2 max-h-[150px] overflow-y-auto pr-1">
              {transportOptions.map((transport) => (
                <label
                  key={transport._id}
                  className="inline-flex items-center gap-2 text-sm"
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
          </div>

          {/* FOOTER */}
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white w-full sm:w-auto"
            >
              Update Voucher
            </Button>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

const ViewVoucher = ({ onClose, voucher, itineraryLogo }) => {
  const { user } = useSelector((state) => state.auth);
  const [companyName, setCompanyName] = useState(
    user?.companyData?.name || user?.company?.name || user?.branch?.company?.name || "our company"
  );

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const userRes = await axiosInstance.get("users/me");
        if (userRes.data.success && userRes.data.user?.companyData?.name) {
          setCompanyName(userRes.data.user.companyData.name);
        }
      } catch (error) {
        console.error("Error fetching company name for voucher:", error);
      }
    };
    fetchCompany();
  }, []);

  if (!voucher) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <ModalContainer id="print-section">
      <div className="w-full max-w-[95%] lg:max-w-[900px] max-h-[90vh] overflow-y-auto min-w-0 bg-white rounded-2xl sm:rounded-[40px] p-4 sm:p-[30px] flex flex-col gap-6 sm:gap-[25px]">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:gap-0 gap-3 min-w-0">
          <h1 className="font-outfit font-bold text-xl sm:text-[30px] text-text-primary text-center sm:text-left">
            Reservation Voucher
          </h1>
          <Button onClick={onClose} className="w-full sm:w-auto justify-center">X</Button>
        </div>

        {/* Company Logo */}
        <div className="flex justify-center">
          <img
            src={
              itineraryLogo ||
              voucher?.hotel?.supplier?.company?.companyLogo ||
              user?.company?.companyLogo ||
              user?.branch?.company?.companyLogo ||
              logo
            }
            alt="Company Logo"
            className="w-[200px] object-contain max-h-[100px]"
            onError={(e) => {
              e.target.src = logo;
            }}
          />
        </div>

        {/* Greeting Section */}
        <div className="text-[15px] text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: voucher?.title?.replace(/Tripocio!?/gi, `<b>${companyName}</b>`)
          }}
        />

        {/* Main Info Box (Quotation Style) */}
        <div className="bg-[#F2F3F7] p-4 sm:p-[20px] rounded-[15px] min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-[15px] break-words">

            <VoucherField label="Confirmation No" value={voucher?.confirmationNo} />
            <VoucherField
              label="Supplier"
              value={
                voucher?.supplier
                  ? `${voucher.supplier.firstName} ${voucher.supplier.lastName}`
                  : "-"
              }
            />

            <VoucherField label="Hotel" value={voucher?.hotel?.name || "-"} />
            <VoucherField label="Destination" value={voucher?.destination || "-"} />

            <VoucherField label="Lead Pax Name" value={voucher?.leadPaxName || "-"} />
            <VoucherField label="Check In" value={voucher?.checkInDate || "-"} />

            <VoucherField label="Check Out" value={voucher?.checkOutDate || "-"} />
            <VoucherField label="Nights" value={voucher?.nights || "-"} />

            <VoucherField label="Total No. Of Rooms" value={voucher?.totalRooms || "-"} />
            <VoucherField label="Room Type" value={voucher?.roomType || "-"} />

            <VoucherField label="No. of Pax" value={voucher?.noOfPax || "-"} />
            <VoucherField label="Transfer Mode" value={voucher?.transferMode || "-"} />

            <VoucherField label="Meal Plan" value={voucher?.mealPlan || "-"} />
            <VoucherField label="Remarks" value={voucher?.remarks || "-"} />

          </div>
        </div>

        {/* Transport Section */}
        {voucher?.transports?.length > 0 && (
          <div className="bg-[#E9F7EF] p-[15px] rounded-[12px]">
            <h4 className="font-semibold text-[16px] text-green-700 mb-[10px]">
              Transports Included
            </h4>
            <ul className="list-disc list-inside text-sm">
              {voucher.transports.map((t, idx) => (
                <li key={idx}>{t?.name || "Unnamed Transport"}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Terms Section */}
        {voucher?.terms && (
          <div className="bg-[#FFF8E1] p-[15px] rounded-[12px]">
            <h4 className="font-semibold text-[16px] mb-[8px]">
              Inclusions & Exclusions
            </h4>
            <div
              className="text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: voucher.terms }}
            />
          </div>
        )}

        {/* Footer */}
        <div className="border-t pt-[15px] text-center text-sm text-gray-500 italic">
          Thank you for choosing {companyName}.
          We wish you a pleasant stay!
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 sm:mt-0">
          <Button className="w-full sm:w-auto bg-primary text-white justify-center" onClick={handlePrint}>
            Print
          </Button>
          <Button className="w-full sm:w-auto bg-primary text-white justify-center">
            Send Mail
          </Button>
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
  // console.log(queryDetails);

  const navigate = useNavigate();

  const {
    register,
    formState: { isSubmitting },
  } = useForm();

  const [addVoucher, setAddVoucher] = useState(false);
  const [editVoucher, setEditVoucher] = useState(false);
  const [viewVoucher, setViewVoucher] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState({});
  const [defaultSettings, setDefaultSettings] = useState(null);

  useEffect(() => {
    const fetchDefaultSettings = async () => {
      try {
        const res = await axiosInstance.get("/default-settings/get");
        if (res.data?.success && res.data?.defaultSettings?.length > 0) {
          setDefaultSettings(res.data.defaultSettings[0]);
        }
      } catch (error) {
        console.error("Failed to fetch default settings:", error);
      }
    };
    fetchDefaultSettings();
  }, []);

  return (
    <div className="w-full flex flex-col gap-[20px] min-w-0 overflow-hidden">
      {/* <h1 className="font-outfit font-bold text-[20px]">Voucher</h1> */}
      <div className="flex flex-col sm:flex-row justify-between flex-wrap gap-[20px] min-w-0">
        <h1 className="font-outfit font-bold text-[20px]">
          Customer/Query Details
        </h1>
        <Button
          className="bg-primary text-white"
          onClick={() => {
            const confirmedProposal = queryDetails?.proposals?.find(
              (p) => p.confirmed
            ) || queryDetails?.proposals?.[0];

            if (!confirmedProposal?._id) {
              toast.error("No proposal found for this query");
              return;
            }

            navigate(
              `/proposal-build/${confirmedProposal._id}/${queryDetails._id}`
            );
          }}
        >
          View Proposal
        </Button>


      </div>

      {/* Customer Details Div */}
      <div className="bg-secondery flex rounded-2xl sm:rounded-[15px] p-4 sm:p-6 gap-6 flex-col min-w-0">
        <h1 className="font-outfit font-bold text-[20px]">
          Customer Information
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0 break-words">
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
              Enquiry For
            </h1>
            <h1 className="font-inter font-normal text-[15px] text-text-primary">
              {queryDetails?.destination || "-"}
            </h1>
          </div>

        </div>
      </div>

      {/* Query Information Div */}
      <div className="bg-secondery flex rounded-2xl sm:rounded-[15px] p-4 sm:p-6 gap-6 flex-col min-w-0">
        <h1 className="font-outfit font-bold text-[20px]">Query Details</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0 break-words">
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
              {queryDetails?.fromDate && queryDetails?.toDate
                ? (() => {
                  const totalDays = daysFromDate(
                    queryDetails.fromDate,
                    queryDetails.toDate
                  );

                  return totalDays > 0 ? totalDays - 1 : 0;
                })()
                : 0}
            </h1>

          </div>


        </div>


      </div>

      <div className="flex flex-col sm:flex-row justify-between w-full gap-3 sm:gap-0 min-w-0">
        <h1 className="font-outfit font-bold text-[20px]">Voucher</h1>
        <Button
          onClick={() => setAddVoucher(true)}
          className="w-full sm:w-auto bg-primary text-white justify-center"
        >
          + Create New Voucher
        </Button>
      </div>

      <div className="flex flex-col gap-4 min-w-0">
        {queryDetails?.vouchers?.length > 0 &&
          queryDetails.vouchers.map((voucher) => (

            <div className="flex flex-col sm:flex-row border-1 p-4 border-border-color rounded-2xl gap-4 w-full justify-between min-w-0" key={voucher._id}>
              <div className="flex h-full flex-row gap-[10px] items-center sm:items-start min-w-0">
                <div className="h-full shrink-0">
                  <CiFileOn size={40} className="h-[50px] w-auto" />
                </div>

                <div className="min-w-0 break-words">
                  <h3 className="font-semibold text-wrap truncate">Voucher - {formatDate(voucher?.createdAt)}</h3>
                  <h1 className="text-sm text-gray-600 truncate">ID : {voucher?.count}</h1>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mt-3 sm:mt-0 min-w-0">
                <Button
                  onClick={() => {
                    setViewVoucher(true);
                    setSelectedVoucher(voucher);
                  }}
                  className="w-full sm:w-auto bg-primary text-white justify-center"
                >
                  View
                </Button>
                <Button
                  onClick={() => {
                    setEditVoucher(true);
                    setSelectedVoucher(voucher);
                  }}
                  className="w-full sm:w-auto justify-center"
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
          refetchQueryDetails={refetchQueryDetails}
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
          refetchQueryDetails={refetchQueryDetails}
          voucherData={selectedVoucher} // pass full voucher object here
        />
      )}
      {viewVoucher && (
        <ViewVoucher
          onClose={() => setViewVoucher(false)}
          queryDetails={queryDetails}
          voucher={selectedVoucher} // pass full voucher object here
          itineraryLogo={defaultSettings?.itineraryLogo}
        />
      )}
    </div>
  );
};

export default VoucherSection;
