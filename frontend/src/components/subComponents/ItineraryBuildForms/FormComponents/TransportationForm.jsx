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
    <div className="flex flex-col gap-5 w-full min-w-0">
      <div className="flex flex-col gap-4 min-w-0">
        <h1 className="font-outfit font-medium text-lg sm:text-xl text-text-primary">
          Suggested Transportation
        </h1>

        <div className="flex flex-col max-h-[60vh] overflow-y-auto gap-4 min-w-0">
          {suggestionsData.length === 0 ? (
            <h1 className="text-center text-lg">
              No transportation found for this branch
            </h1>
          ) : (
            suggestionsData.map((data, index) => (
              <div
                key={`${data.name}-${index}`}
                className="bg-secondery p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between relative w-full min-w-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full min-w-0">
                  <img
                    src={data?.image}
                    alt="img"
                    className="w-full sm:w-32 h-40 sm:h-32 object-cover border rounded-lg flex-shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <h1 className="text-sm sm:text-base font-semibold truncate">{data?.name}</h1>
                    <h3 className="text-xs sm:text-sm text-gray-600 truncate">{data?.category}</h3>
                    {data.price && data.price.length > 0 && (
                      <p className="text-xs sm:text-sm text-gray-500 truncate">
                        Available: {data.price.map((p) => p.type).join(", ")}
                      </p>
                    )}
                  </div>
                </div>
                <div className="w-full sm:w-auto flex sm:justify-end">
                  <Button
                    onClick={() => setSelectedSuggestion(data)}
                    className="w-full sm:w-auto bg-primary text-white justify-center text-sm px-3 py-2"
                  >
                    +
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
        <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl">
          Transportation in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="w-full sm:w-auto bg-red-600 text-white justify-center">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-4 min-w-0">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
            <Selector
              control={control}
              id="supplier"
              label="Suppliers"
              register={register}
              setValue={setValue}
              options={suppliersData}
              className="w-full"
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
                className="w-full"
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
                className="w-full"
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
                className="w-full"
                required
              />
            ) : (
              <InputBox
                id="name"
                label="Name"
                register={register}
                type="text"
                placeholder="--"
                className="w-full"
                isfrezz={selectedSuggestion?.name}
                registerOptions={{
                  required: "Transport name is required",
                }}
                errorMessage={errors?.name?.message}
              />
            )}
          </div>

          {selectedType === "PVT" ? (
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <InputBox
                id="vehicleCost"
                label="Vehicle Cost"
                register={register}
                type="number"
                placeholder="0"
                className="w-full"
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
                className="w-full"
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
            <div className="w-full flex flex-col gap-4 p-4 rounded-2xl bg-secondery min-w-0">
              <span>Enter No Of Persons</span>
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
                <InputBox
                  id="adult"
                  label="No of Adult"
                  register={register}
                  type="number"
                  placeholder="9"
                  className="w-full"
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
                  className="w-full"
                  bg="!bg-secondery"
                  registerOptions={{ valueAsNumber: true }}
                  errorMessage={errors?.child?.message}
                />
                <InputBox
                  id="adultRate"
                  label="Adult Rate"
                  register={register}
                  type="number"
                  className="w-full"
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
                  className="w-full"
                  bg="!bg-secondery"
                  registerOptions={{ valueAsNumber: true }}
                  errorMessage={errors?.childRate?.message}
                />
              </div>
            </div>
          )}

          {/* Rest of the form remains the same */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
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
              className="w-full"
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
              className="w-full"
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
              className="w-full"
              bg="!bg-secondery"
              defaultValue="02:00"
              registerOptions={{
                required: "Transport end is required",
              }}
              errorMessage={errors?.end?.message}
            />
          </div>

          <div className="w-full flex flex-col gap-4 py-4 rounded-2xl min-w-0">
            <Editor control={control} id="description" title="Description" />
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 min-w-0">
            <Button
              onClick={onSave}
              type="button"
              className="bg-transparent border-primary border-1 text-primary w-full sm:w-auto justify-center"
            >
              Next
            </Button>
            <Button
              loading={isSubmitting}
              type="submit"
              className="bg-primary text-white w-full sm:w-auto justify-center"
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
