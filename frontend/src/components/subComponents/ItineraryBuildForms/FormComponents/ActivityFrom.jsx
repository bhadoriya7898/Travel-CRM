/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Selector from "../../../ui/Selector";
import InputBox from "../../../ui/InputBox";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import axiosInstance from "../../../../utils/axiosInstance";
import { activity as ActivityIcon } from "../../../../utils/ititneraryIcons";
import { toast } from "react-toastify";

const ActivityForm = ({
  onSave,
  day = 1,
  branch,
  suppliers,
  selectedDate,
  itinerariesDetails,
  postActivity,
  onSubmitSuccess,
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
  const [insertionType, setInsertionType] = useState("manual");

  const handleResetForm = () => {
    reset();
    setInsertionType("manual");
    setSelectedSuggestion({});
    setDatesAndPersons();
  };

  const setDatesAndPersons = () => {
    setValue("date", selectedDate);
    setValue("adult", itinerariesDetails?.adult || 0);
    setValue("child", itinerariesDetails?.child || 0);
  };

  useEffect(() => {
    if (branch) {
      const getSuggestions = async () => {
        try {
          const res = await axiosInstance.get(
            `admin-settings/activity/get/branch/date?branch=${branch}&date=${selectedDate}`
          );
          setSuggestionsData(res.data.activities || []);
        } catch (error) {
          console.error("Error fetching activities:", error);
          toast.error("Failed to fetch suggested activities");
        }
      };
      getSuggestions();
    }
  }, [branch]);

  useEffect(() => {
    if (selectedSuggestion?.name) {
      setValue("name", selectedSuggestion.name || "");
      setValue("description", selectedSuggestion.activityDetails || "");
      setValue("price", selectedSuggestion.price?.[0] || []);
      if (selectedSuggestion.image) setValue("image", selectedSuggestion.image);
      setValue("destination", selectedSuggestion.destination || "");
      setInsertionType("auto");
    }
  }, [selectedSuggestion, setValue]);

  useEffect(() => {
    const supp = suppliers?.map((item) => ({
      label: `${item?.firstName} ${item?.lastName}`,
      value: item?._id,
    }));
    setSuppliersData(supp);
  }, [suppliers]);

  useEffect(() => {
    if (selectedDate) {
      handleResetForm();
    }
  }, [selectedDate, itinerariesDetails, reset, setValue]);

  const onFormSubmit = async (data) => {
    try {
      const supplier = suppliers.find(
        ({ _id }) => _id.toString() === data.supplier
      );
      const payload = {
        data: { ...data, supplier },
        day: selectedDate,
        insertionType,
      };
      const { data: res } = await postActivity(payload);
      if (!res.success) {
        toast.error(res.message || "Failed to add activity");
        return;
      }
      toast.success(res.message || "Activity added successfully");
      handleResetForm();
      onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add activity. Please try again.");
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full min-w-0">
      <div className="flex flex-col gap-4 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
          <h1 className="font-outfit font-medium text-lg sm:text-xl text-text-primary">
            Suggested Activities
          </h1>
        </div>
        <div className="flex flex-col max-h-[60vh] overflow-y-auto gap-4 min-w-0">
          {suggestionsData.length === 0 ? (
            <h1 className="text-center text-lg">
              No activities found for this branch
            </h1>
          ) : (
            suggestionsData.map((data, index) => (
              <div
                key={`${data.name}-${index}`}
                className="bg-secondery p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between relative w-full min-w-0"
              >
                <span className="absolute -top-2 -left-2 bg-primary/15 p-1 rounded-full cursor-pointer">
                  <ActivityIcon size={18} className="text-text-primary" />
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full min-w-0">
                  <img
                    src={data?.image}
                    alt="img"
                    className="w-full sm:w-32 h-40 sm:h-32 object-cover border rounded-lg flex-shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <h1 className="text-sm sm:text-base font-semibold truncate">{data?.name}</h1>
                    <h3 className="text-xs sm:text-sm text-gray-600 truncate">{data?.category}</h3>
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

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full min-w-0">
        <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl">
          Activity in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="w-full sm:w-auto bg-red-600 text-white justify-center">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-4 min-w-0">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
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
            {suggestionsData && suggestionsData.length > 0 ? (
              <Selector
                control={control}
                id="name"
                label="Activity Name"
                register={register}
                setValue={setValue}
                options={suggestionsData.map((a) => ({
                  label: a.name,
                  value: a.name,
                }))}
                onChange={(name) => {
                  const activity = suggestionsData.find((a) => a.name === name);
                  if (activity) {
                    setSelectedSuggestion(activity);
                  }
                }}
                className="w-full"
                required
              />
            ) : (
              <InputBox
                id="name"
                label="Activity Name"
                register={register}
                type="text"
                isfrezz={selectedSuggestion?.name}
                className="w-full"
                defaultValue={selectedSuggestion?.name}
                registerOptions={{ required: "Activity name is required" }}
                errorMessage={errors?.name?.message}
              />
            )}
          </div>

          <div className="w-full flex flex-col gap-4 p-4 rounded-2xl bg-secondery min-w-0">
            <span>Enter No Of Persons</span>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <InputBox
                id="adult"
                label="Adult"
                register={register}
                type="number"
                defaultValue={itinerariesDetails?.adult || 0}
                className="w-full"
                bg="!bg-secondery"
                registerOptions={{ required: "Number of adults is required" }}
                errorMessage={errors?.adult?.message}
              />
              <InputBox
                id="child"
                label="Child"
                register={register}
                type="number"
                defaultValue={itinerariesDetails?.child || 0}
                registerOptions={{ valueAsNumber: true }}
                className="w-full"
                bg="!bg-secondery"
              />
            </div>
          </div>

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
              registerOptions={{ required: "Activity date is required" }}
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
              registerOptions={{ required: "Activity start is required" }}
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
              defaultValue="14:00"
              registerOptions={{ required: "Activity end is required" }}
              errorMessage={errors?.end?.message}
            />
          </div>

          <div className="w-full flex flex-col gap-4 py-4 rounded-2xl min-w-0">
            <Editor control={control} id="description" title="Description" />
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-end gap-3 min-w-0">
            <Button
              onClick={onSave}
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

export default ActivityForm;
