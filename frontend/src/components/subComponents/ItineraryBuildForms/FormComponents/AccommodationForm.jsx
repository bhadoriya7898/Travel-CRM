/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axiosInstance from "../../../../utils/axiosInstance";
import { accommodation as Accommodation } from "../../../../utils/ititneraryIcons";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import Selector from "../../../ui/Selector";
import { toast } from "react-toastify";

const AccommodationForm = ({
  onSave,
  day = 1,
  suppliers,
  selectedDate,
  itinerariesDetails,
  branch,
  onSubmitSuccess,
  postAccommodation,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm();
  const [selectedSuggestion, setSelectedSuggestion] = useState({});
  const [suggestionsData, setSuggestionsData] = useState([]);
  const [suppliersData, setSuppliersData] = useState([]);
  const [selectedRoomTypeId, setSelectedRoomTypeId] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [insertionType, setInsertionType] = useState("manual");
  const [roomTypesData, setRoomTypesData] = useState([]);
  const [mealPlansData, setMealPlansData] = useState([]);

  const onFormSubmit = async (data) => {
    if (
      !data.single &&
      !data.double &&
      !data.triple &&
      !data.quad &&
      !data.cbw &&
      !data.cnb
    ) {
      toast.error("Minimum 1 room is required of any type");
      return;
    }
    let roomType = data.roomType;
    const supplier = suppliers.find(
      ({ _id }) => _id.toString() === data.supplier
    );
    if (insertionType === "auto") {
      roomType = selectedPrice && selectedPrice.roomType.name;
    }
    const payload = {
      data: { ...data, price: selectedPrice, roomType, supplier },
      day: selectedDate,
      insertionType,
    };
    console.log(payload);
    try {
      const { data } = await postAccommodation(payload);
      if (!data.success) {
        toast.error(data.message);
        return;
      }
      toast.success(data.message);
      handleResetForm();
      onSubmitSuccess();
      console.log(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to add accommodation. Please try again");
    }
  };

  const handleResetForm = () => {
    reset();
    setSelectedRoomTypeId(null);
    setSelectedPrice(null);
    setInsertionType("manual");
    setSelectedSuggestion({});
    setCheckInOutDates();
  };

  const roomNameOptions =
    selectedSuggestion?.price?.map((p) => ({
      label: p.roomType.name,
      value: p.roomType._id,
    })) || [];

  const onRoomNameChange = (roomTypeId) => {
    setSelectedRoomTypeId(roomTypeId);
    const priceObj = selectedSuggestion.price.find(
      (p) => p.roomType._id === roomTypeId
    );
    if (priceObj) {
      setValue("roomType", priceObj.roomType.name);
      setValue("mealPlan", priceObj.mealName.name);
      setSelectedPrice(priceObj);
    }
  };

  const setCheckInOutDates = () => {
    const checkIn = new Date(selectedDate);
    const checkOut = new Date(checkIn);
    checkOut.setDate(checkOut.getDate() + 1);
    setValue("checkInDate", checkIn.toISOString().split("T")[0]);
    setValue("checkOutDate", checkOut.toISOString().split("T")[0]);
    setValue("checkInTime", "12:00");
    setValue("checkOutTime", "10:00");
  };

  useEffect(() => {
    if (branch && selectedDate) {
      const getSuggestions = async () => {
        try {
          const { data } = await axiosInstance.get(
            `admin-settings/hotel/get/branch/date?branch=${branch}&date=${selectedDate}`
          );
          if (!data.success) {
            return;
          }
          console.log(data);
          setSuggestionsData(data.hotels);
        } catch (error) {
          console.error(
            "Error fetching hotels data from admin settings:",
            error
          );
        }
      };
      getSuggestions();
    }

    // Fetch Room Types
    const fetchRoomTypes = async () => {
      try {
        const { data } = await axiosInstance.get("admin-settings/room-type/get");
        if (data.success) {
          setRoomTypesData(data.roomTypes.map(rt => ({ label: rt.name, value: rt.name })));
        }
      } catch (error) {
        console.error("Error fetching room types:", error);
      }
    };

    // Fetch Meal Plans
    const fetchMealPlans = async () => {
      try {
        const { data } = await axiosInstance.get("admin-settings/meal-plan/get");
        if (data.success) {
          setMealPlansData(data.mealPlans.map(mp => ({ label: mp.name, value: mp.name })));
        }
      } catch (error) {
        console.error("Error fetching meal plans:", error);
      }
    };

    fetchRoomTypes();
    fetchMealPlans();

  }, [branch, selectedDate]);

  useEffect(() => {
    const supp = suppliers?.map((item) => ({
      label: `${item?.firstName} ${item?.lastName}`,
      value: item?._id,
    }));
    setSuppliersData(supp);
  }, [suppliers]);

  useEffect(() => {
    if (selectedSuggestion?._id) {
      setInsertionType("auto");
      // Default values for hotel
      setValue("name", selectedSuggestion.name || "");
      setValue("destination", selectedSuggestion.destination || "");
      setValue("category", selectedSuggestion.category || "");
      setValue("description", selectedSuggestion.hotelDetails || "");
      setValue("image", selectedSuggestion?.image || "");

      const prices = selectedSuggestion.price || [];
      if (prices.length === 1) {
        // Only one price, use input boxes
        setValue("roomType", prices[0].roomType.name);
        setValue("mealPlan", prices[0].mealPlan.name);
        setSelectedRoomTypeId(prices[0].roomType._id);
      } else if (prices.length > 1) {
        // Multiple prices - default select first room type
        setSelectedRoomTypeId(prices[0].roomType._id);
        setValue("roomType", prices[0].roomType.name);
        setValue("mealPlan", prices[0].mealPlan.name);
      } else {
        setSelectedRoomTypeId(null);
        setValue("roomType", "");
        setValue("mealPlan", "");
      }
      setValue("price", prices);
      if (prices.length > 0) {
        setSelectedPrice(prices[0]);
      }
    }
  }, [selectedSuggestion, setValue]);

  useEffect(() => {
    if (selectedDate) {
      handleResetForm();
    }
  }, [itinerariesDetails, selectedDate, day, setValue]);

  return (
    <div className="flex flex-col gap-[30px] flex-wrap w-full">
      {suggestionsData && suggestionsData.length === 0 ? (
        <h1 className="text-center text-lg">
          No accommodations found for this itinerary
        </h1>
      ) : (
        <div className="flex flex-col gap-[20px]">
          <h1 className="font-outfit font-medium text-[20px] text-text-primary">
            Suggested Accommodations
          </h1>

          <div className="flex flex-col max-h-[200px] overflow-auto gap-[20px]">
            {suggestionsData?.map((data, index) => (
              <div
                key={`${data.name}-${index}`}
                className="bg-secondery p-[20px] rounded-[20px] h-[166px]  min-h-[166px] flex flex-row gap-[10px] items-center justify-between flex-wrap relative mx-[20px] my-[15px]"
              >
                <span className="absolute -top-3 -left-3 bg-primary/15 p-1 rounded-full  cursor-pointer">
                  <Accommodation size={18} className="text-text-primary" />
                </span>
                <div className="flex flex-row items-center h-full gap-[10px]">
                  <img
                    src={data?.image}
                    alt="img"
                    className="h-full border-1 rounded-[10px] aspect-square"
                  />
                  <div className="flex flex-col">
                    <h1>{data?.name} </h1>
                    <h3>{data?.category}</h3>
                  </div>
                </div>
                <div>
                  <Button
                    onClick={() => setSelectedSuggestion(data)}
                    className="bg-primary text-white"
                  >
                    +
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-between mx-3">
        <h1 className="font-outfit font-medium text-[28px]">
          Accommondation in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="bg-red-600 text-white">
          Reset
        </Button>
      </div>
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-[20px]">
          <div className="w-full flex flex-row gap-[20px]  justify-between flex-wrap md:flex-wrap ">
            {/* <Selector
              control={control}
              id={"destination"}
              label="Destination"
              register={register}
              setValue={setValue}
              options={destinations}
              defaultValue={selectedSuggestion?.destination}
              className={" !max-w-full"}
              required
            /> */}
            <Selector
              control={control}
              id={"supplier"}
              label="Suppliers"
              register={register}
              setValue={setValue}
              options={suppliersData}
              // defaultValue={selectedSuggestion}
              className={"!max-w-full"}
              required
            />

            {suggestionsData && suggestionsData.length > 0 ? (
              <Selector
                control={control}
                id={"name"}
                label="Hotel Name"
                register={register}
                setValue={setValue}
                options={suggestionsData.map((h) => ({
                  label: h.name,
                  value: h.name,
                }))}
                onChange={(name) => {
                  const hotel = suggestionsData.find((h) => h.name === name);
                  if (hotel) {
                    setSelectedSuggestion(hotel);
                  }
                }}
                className={"!max-w-full"}
                required
              />
            ) : (
              <InputBox
                id={"name"}
                label={"Hotel Name"}
                register={register}
                type="text"
                isfrezz={selectedSuggestion?.name}
                placeholder="Hotel Name"
                defaultValue={selectedSuggestion?.name}
                registerOptions={{ required: "Hotel name is required" }}
                errorMessage={errors?.name?.message}
              />
            )}

            <Selector
              control={control}
              id={"category"}
              label="Category"
              register={register}
              setValue={setValue}
              options={
                selectedSuggestion?.category
                  ? [
                    {
                      label: String(selectedSuggestion.category),
                      value: selectedSuggestion.category,
                    },
                  ]
                  : [
                    { label: "1", value: 1 },
                    { label: "2", value: 2 },
                    { label: "3", value: 3 },
                    { label: "4", value: 4 },
                    { label: "5", value: 5 },
                  ]
              }
              className={"!w-full"}
              required
            />
            {selectedSuggestion?.price &&
              selectedSuggestion.price.length > 1 ? (
              <Selector
                id={"roomType"}
                label="Room Type"
                control={control}
                register={register}
                setValue={setValue}
                options={roomNameOptions}
                defaultValue={selectedRoomTypeId}
                onChange={onRoomNameChange}
                required
              />
            ) : (
              <Selector
                id={"roomType"}
                label="Room Type"
                control={control}
                register={register}
                setValue={setValue}
                options={roomTypesData}
                defaultValue={selectedSuggestion?.price?.[0]?.roomType?.name}
                // isfrezz={selectedSuggestion?.price?.[0]?.roomType?.name}
                required
                className={"!w-full"}
              />
            )}

            <Selector
              id={"mealPlan"}
              label="Meal Plan"
              control={control}
              register={register}
              setValue={setValue}
              options={mealPlansData}
              defaultValue={selectedSuggestion?.price?.[0]?.mealPlan?.name}
              // isfrezz={selectedSuggestion?.price?.[0]?.mealPlan?.name}
              required
              className={"!w-full"}
            />
          </div>
          <div className="w-full flex flex-col justify-between gap-[20px]   px-[10px] py-[20px]  rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
            <span>Enter No Of Rooms</span>
            <div className="w-full flex flex-row justify-between gap-[20px]    flex-wrap md:flex-wrap">
              <InputBox
                id={"single"}
                label={"Single"}
                register={register}
                registerOptions={{ valueAsNumber: true, min: 0 }}
                type="number"
                defaultValue={0}
                className={"!"}
                bg={"!bg-secondery"}
              />
              <InputBox
                id={"double"}
                label={"Double"}
                register={register}
                registerOptions={{ valueAsNumber: true, min: 0 }}
                type="number"
                defaultValue={0}
                className={"!"}
                bg={"!bg-secondery"}
              />
              <InputBox
                id={"triple"}
                label={"Triple"}
                registerOptions={{ valueAsNumber: true, min: 0 }}
                register={register}
                type="number"
                defaultValue={0}
                className={"!"}
                bg={"!bg-secondery"}
              />
              <InputBox
                id={"quad"}
                label={"Quad"}
                registerOptions={{ valueAsNumber: true, min: 0 }}
                register={register}
                type="number"
                defaultValue={0}
                className={"!"}
                bg={"!bg-secondery"}
              />
              <InputBox
                id={"cnb"}
                label={"CNB"}
                register={register}
                type="number"
                registerOptions={{ valueAsNumber: true, min: 0 }}
                defaultValue={0}
                className={"!"}
                bg={"!bg-secondery"}
              />{" "}
              <InputBox
                id={"cwb"}
                label={"CWB"}
                register={register}
                registerOptions={{ valueAsNumber: true, min: 0 }}
                type="number"
                defaultValue={0}
                className={"!"}
                bg={"!bg-secondery"}
              />
            </div>
          </div>
          <div className="w-full flex flex-row justify-between gap-[20px]   px-[10px] py-[20px]  rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
            <InputBox
              id={"checkInDate"}
              label={"Check In Date"}
              register={register}
              registerOptions={{
                required: "Check in date is required",
              }}
              errorMessage={errors?.checkInDate?.message}
              min={
                selectedDate
                  ? new Date(selectedDate).toISOString().split("T")[0]
                  : ""
              }
              max={
                selectedDate
                  ? new Date(selectedDate).toISOString().split("T")[0]
                  : ""
              }
              type="date"
              placeholder="--"
              className={"  "}
              bg={"!bg-secondery"}
              required
            />
            <InputBox
              id={"checkOutDate"}
              label={"Check Out Date"}
              register={register}
              min={
                selectedDate
                  ? new Date(selectedDate).toISOString().split("T")[0]
                  : ""
              }
              max={
                itinerariesDetails?.endDate
                  ? new Date(itinerariesDetails.endDate)
                    .toISOString()
                    .split("T")[0]
                  : ""
              }
              type="date"
              placeholder="--"
              className={""}
              bg={"!bg-secondery"}
              registerOptions={{
                required: "Check out date is required",
              }}
              errorMessage={errors?.checkOutDate?.message}
            />
            <InputBox
              id={"checkInTime"}
              label={"Check In Time"}
              register={register}
              type="time"
              placeholder="--"
              className={""}
              bg={"!bg-secondery"}
              registerOptions={{
                required: "Check in time is required",
              }}
              errorMessage={errors?.checkInTime?.message}
            />

            <InputBox
              id={"checkOutTime"}
              label={"Check Out Time"}
              register={register}
              type="time"
              placeholder="--"
              className={""}
              bg={"!bg-secondery"}
              registerOptions={{
                required: "Check out time is required",
              }}
              errorMessage={errors?.checkOutTime?.message}
            />
          </div>
          <div className="w-full flex flex-col  gap-[20px]   py-[20px] pb-[40px]  rounded-[20px] ">
            <Editor
              control={control}
              id={"description"}
              title={"Description"}
              value={""}
            />
          </div>
          <div className="flex justify-between flex-wrap md:flex-nowrap">
            <Button
              onClick={onSave}
              className="bg-transparent border-primary border-1 text-primary !w-fit "
            >
              {" "}
              Next
            </Button>
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white !w-fit"
            >
              {" "}
              Submit
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AccommodationForm;
