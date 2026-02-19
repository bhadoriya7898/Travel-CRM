/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Selector from "../../../ui/Selector";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import axiosInstance from "../../../../utils/axiosInstance";
import { toast } from "react-toastify";

const TransportationForm = ({
  onSave,
  day = 1,
  branch,
  suppliers,
  itinerariesDetails,
  selectedDate,
  postTransport,
  onSubmitSuccess,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const [selectedSuggestion, setSelectedSuggestion] = useState({});
  const [suggestionsData, setSuggestionsData] = useState([]);
  const [suppliersData, setSuppliersData] = useState([]);
  const [insertionType, setInsertionType] = useState("manual");
  const [availablePriceTypes, setAvailablePriceTypes] = useState([]);

  const selectedType = watch("type");

  const setDatesAndPersons = () => {
    if (selectedDate) {
      setValue("date", new Date(selectedDate).toISOString().split("T")[0]);
    }
    setValue("adult", itinerariesDetails?.adult || 0);
    setValue("child", itinerariesDetails?.child || 0);
  };

  const handleResetForm = () => {
    reset();
    setInsertionType("manual");
    setSelectedSuggestion({});
    setAvailablePriceTypes([]);
    setDatesAndPersons();
  };

  // Extract unique price types from selected suggestion
  useEffect(() => {
    if (selectedSuggestion?.price && selectedSuggestion.price.length > 0) {
      const types = [...new Set(selectedSuggestion.price.map((p) => p.type))];
      setAvailablePriceTypes(types);
      // Auto-select first available type
      if (types.length > 0) {
        setValue("type", types[0]);
      }
    }
  }, [selectedSuggestion]);

  // Fill form when price type changes
  const handlePriceTypeChange = (type) => {
    const priceData = selectedSuggestion.price?.find((p) => p.type === type);
    if (priceData) {
      if (priceData.type === "PVT") {
        setValue("vehicleCost", priceData.vehicleCost || 0);
        setValue("capacity", priceData.capacity || 0);
        setValue("adultRate", 0);
        setValue("childRate", 0);
      } else {
        setValue("adultRate", priceData.adultRate || 0);
        setValue("childRate", priceData.childRate || 0);
        setValue("vehicleCost", 0);
        setValue("capacity", 0);
      }
      setInsertionType("auto");
    }
  };

  useEffect(() => {
    const supp = suppliers?.map((item) => ({
      label: `${item?.firstName} ${item?.lastName}`,
      value: item?._id,
    }));
    setSuppliersData(supp || []);
  }, [suppliers]);

  useEffect(() => {
    if (branch && selectedDate) {
      const getSuggestions = async () => {
        try {
          const res = await axiosInstance.get(
            `admin-settings/transfer/get/branch/date?branch=${branch}&date=${selectedDate}`
          );
          setSuggestionsData(res?.data?.transfers || []);
        } catch (error) {
          console.error("Error fetching transfers:", error);
          toast.error("Failed to fetch suggested transportation");
        }
      };
      getSuggestions();
    }
  }, [branch, selectedDate]);

  useEffect(() => {
    if (selectedSuggestion?.name) {
      console.log(selectedSuggestion);
      setValue("name", selectedSuggestion.name || "");
      if (selectedSuggestion.price && selectedSuggestion.price.length > 0) {
        setValue("type", selectedSuggestion.price[0].type);
        setValue("vehicleCost", selectedSuggestion.price[0].vehicleCost);
        setValue("capacity", selectedSuggestion.price[0].capacity);
        setValue("adultRate", selectedSuggestion.price[0].adultRate);
        setValue("childRate", selectedSuggestion.price[0].childRate);
      }
      if (selectedSuggestion?.image) {
        setValue("image", selectedSuggestion?.image);
      }
      if (selectedSuggestion?.destination) {
        setValue("destination", selectedSuggestion.destination);
      }

      setInsertionType("auto");
    }
  }, [selectedSuggestion, setValue]);

  useEffect(() => {
    if (selectedDate) {
      handleResetForm();
    }
  }, [selectedDate, itinerariesDetails]);

  const onFormSubmit = async (data) => {
    try {
      delete data.adultRate;
      delete data.childRate;
      delete data.vehicleCost;
      delete data.capacity;
      const supplier = suppliers.find(
        ({ _id }) => _id.toString() === data.supplier
      );
      let price = null;
      if (selectedSuggestion?.name) {
        price = selectedSuggestion.price.find(({ type }) => type === data.type);
      }
      const payload = {
        data: { ...data, supplier, price },
        day: selectedDate,
        insertionType,
      };
      console.log(payload);

      const { data: res } = await postTransport(payload);

      if (!res.success) {
        toast.error(res.message || "Failed to add transport");
        return;
      }

      toast.success(res.message || "Transport added successfully");
      handleResetForm();
      onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add transport. Please try again.");
    }
  };

  return (
    <div className="flex flex-col gap-[30px] flex-wrap">
      <div className="flex flex-col gap-[20px]">
        <h1 className="font-outfit font-medium text-[20px] text-text-primary">
          Suggested Transportation
        </h1>

        <div className="flex flex-col max-h-[200px] overflow-auto gap-[20px]">
          {suggestionsData.length === 0 ? (
            <h1 className="text-center text-lg">
              No transportation found for this branch
            </h1>
          ) : (
            suggestionsData.map((data, index) => (
              <div
                key={`${data.name}-${index}`}
                className="bg-secondery p-[20px] rounded-[20px] h-[166px] min-h-[166px] flex flex-row gap-[10px] items-center justify-between flex-wrap"
              >
                <div className="flex flex-row items-center h-full gap-[10px]">
                  <img
                    src={data?.image}
                    alt="img"
                    className="h-full border-1 rounded-[10px] aspect-square"
                  />
                  <div className="flex flex-col">
                    <h1>{data?.name}</h1>
                    <h3>{data?.category}</h3>
                    {data.price && data.price.length > 0 && (
                      <p className="text-sm text-gray-500">
                        Available: {data.price.map((p) => p.type).join(", ")}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  onClick={() => setSelectedSuggestion(data)}
                  className="bg-primary text-white"
                >
                  +
                </Button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex justify-between">
        <h1 className="font-outfit font-medium text-[28px]">
          Transportation in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="bg-red-600 text-white">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-[20px]">
          <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
            <Selector
              control={control}
              id="supplier"
              label="Suppliers"
              register={register}
              setValue={setValue}
              options={suppliersData}
              className="!w-full"
              required
            />

            {availablePriceTypes.length > 0 ? (
              <Selector
                control={control}
                id="type"
                label="Transfer Type"
                register={register}
                setValue={setValue}
                options={availablePriceTypes.map((type) => ({
                  label: type,
                  value: type,
                }))}
                className="!w-full"
                required
                onChange={(value) => handlePriceTypeChange(value)}
              />
            ) : (
              <Selector
                control={control}
                id="type"
                label="Transfer Type"
                register={register}
                setValue={setValue}
                options={[
                  { label: "SIC", value: "SIC" },
                  { label: "PVT", value: "PVT" },
                ]}
                className="!w-full"
                required
              />
            )}

            {suggestionsData && suggestionsData.length > 0 ? (
              <Selector
                control={control}
                id="name"
                label="Transport Name"
                register={register}
                setValue={setValue}
                options={suggestionsData.map((t) => ({
                  label: t.name,
                  value: t.name,
                }))}
                onChange={(name) => {
                  const transport = suggestionsData.find((t) => t.name === name);
                  if (transport) {
                    setSelectedSuggestion(transport);
                  }
                }}
                className="!w-full"
                required
              />
            ) : (
              <InputBox
                id="name"
                label="Name"
                register={register}
                type="text"
                placeholder="--"
                className="!w-full"
                isfrezz={selectedSuggestion?.name}
                registerOptions={{
                  required: "Transport name is required",
                }}
                errorMessage={errors?.name?.message}
              />
            )}
          </div>

          {selectedType === "PVT" ? (
            <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
              <InputBox
                id="vehicleCost"
                label="Vehicle Cost"
                register={register}
                type="number"
                placeholder="0"
                className="!w-full"
                defaultValue={0}
                bg="bg-white"
                registerOptions={{
                  required: "Vehicle cost is required",
                  valueAsNumber: true,
                }}
                errorMessage={errors?.vehicleCost?.message}
                isfrezz={selectedSuggestion?.price?.some(
                  (p) => p.type === selectedType
                )}
              />
              <InputBox
                id="capacity"
                label="Vehicle Capacity"
                register={register}
                type="number"
                className="!w-full"
                bg="bg-white"
                min={0}
                defaultValue={0}
                registerOptions={{
                  required: "Vehicle capacity is required",
                  valueAsNumber: true,
                }}
                errorMessage={errors?.capacity?.message}
                isfrezz={selectedSuggestion?.price?.some(
                  (p) => p.type === selectedType
                )}
              />
            </div>
          ) : (
            <div className="w-full flex flex-col justify-between gap-[20px] px-[10px] py-[20px] rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
              <span>Enter No Of Persons</span>
              <div className="w-full flex flex-row gap-[20px] flex-wrap md:flex-wrap">
                <InputBox
                  id="adult"
                  label="No of Adult"
                  register={register}
                  type="number"
                  placeholder="9"
                  className="!w-full"
                  defaultValue={itinerariesDetails?.adult || 0}
                  bg="!bg-secondery"
                  registerOptions={{
                    required: "Number of adult is required",
                    valueAsNumber: true,
                  }}
                  errorMessage={errors?.adult?.message}
                />
                <InputBox
                  id="child"
                  label="Number Of Child"
                  register={register}
                  type="number"
                  defaultValue={itinerariesDetails?.child || 0}
                  placeholder="3"
                  className="!w-full"
                  bg="!bg-secondery"
                  registerOptions={{ valueAsNumber: true }}
                  errorMessage={errors?.child?.message}
                />
                <InputBox
                  id="adultRate"
                  label="Adult Rate"
                  register={register}
                  type="number"
                  className="!w-full"
                  defaultValue={0}
                  isfrezz={selectedSuggestion?.name}
                  bg="!bg-secondery"
                  registerOptions={{
                    required: "Adult rate is required",
                    valueAsNumber: true,
                  }}
                  errorMessage={errors?.adultRate?.message}
                />
                <InputBox
                  id="childRate"
                  label="Child Rate"
                  isfrezz={selectedSuggestion?.name}
                  register={register}
                  type="number"
                  defaultValue={0}
                  className="!w-full"
                  bg="!bg-secondery"
                  registerOptions={{ valueAsNumber: true }}
                  errorMessage={errors?.childRate?.message}
                />
              </div>
            </div>
          )}

          {/* Rest of the form remains the same */}
          <div className="w-full flex flex-row justify-between gap-[20px] bg-secondery px-[10px] py-[15px] rounded-[20px] flex-wrap md:flex-nowrap">
            <InputBox
              id="date"
              label="Date"
              register={register}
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
              defaultValue={
                selectedDate
                  ? new Date(selectedDate).toISOString().split("T")[0]
                  : ""
              }
              type="date"
              placeholder="--"
              className=""
              bg="!bg-secondery"
              registerOptions={{
                required: "Transport date is required",
              }}
              errorMessage={errors?.date?.message}
            />

            <InputBox
              id="start"
              label="Start"
              register={register}
              type="time"
              placeholder="--"
              className="!w-full"
              bg="!bg-secondery"
              defaultValue="12:00"
              registerOptions={{
                required: "Transport start is required",
              }}
              errorMessage={errors?.start?.message}
            />
            <InputBox
              id="end"
              label="End"
              register={register}
              type="time"
              placeholder="--"
              className="!w-full"
              bg="!bg-secondery"
              defaultValue="02:00"
              registerOptions={{
                required: "Transport end is required",
              }}
              errorMessage={errors?.end?.message}
            />
          </div>

          <div className="w-full flex flex-col gap-[20px] px-[10px] py-[20px] pb-[40px] rounded-[20px]">
            <Editor control={control} id="description" title="Description" />
          </div>

          <div className="flex justify-between flex-wrap md:flex-nowrap">
            <Button
              onClick={onSave}
              type="button"
              className="bg-transparent border-primary border-1 text-primary !w-fit"
            >
              Next
            </Button>
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white !w-fit"
            >
              Submit
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TransportationForm;
