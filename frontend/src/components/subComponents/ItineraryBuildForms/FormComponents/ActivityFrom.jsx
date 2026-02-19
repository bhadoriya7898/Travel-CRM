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
    <div className="flex flex-col gap-[30px] flex-wrap">
      <div className="flex flex-col gap-[20px]">
        <div className="flex justify-between">
          <h1 className="font-outfit font-medium text-[20px] text-text-primary">
            Suggested Activities
          </h1>
        </div>
        <div className="flex flex-col max-h-[200px] overflow-auto gap-[20px]">
          {suggestionsData.length === 0 ? (
            <h1 className="text-center text-lg">
              No activities found for this branch
            </h1>
          ) : (
            suggestionsData.map((data, index) => (
              <div
                key={`${data.name}-${index}`}
                className="bg-secondery p-[20px] rounded-[20px] h-[166px] min-h-[166px] flex flex-row gap-[10px] items-center justify-between flex-wrap relative mx-[20px] my-[15px]"
              >
                <span className="absolute -top-3 -left-3 bg-primary/15 p-1 rounded-full cursor-pointer">
                  <ActivityIcon size={18} className="text-text-primary" />
                </span>
                <div className="flex flex-row items-center h-full gap-[10px]">
                  <img
                    src={data?.image}
                    alt="img"
                    className="h-full border-1 rounded-[10px] aspect-square"
                  />
                  <div className="flex flex-col">
                    <h1>{data?.name}</h1>
                    <h3>{data?.category}</h3>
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

      <div className="flex justify-between mx-3">
        <h1 className="font-outfit font-medium text-[28px]">
          Activity in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="bg-red-600 text-white">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-[20px]">
          <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-nowrap">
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
                className="!w-full"
                required
              />
            ) : (
              <InputBox
                id="name"
                label="Activity Name"
                register={register}
                type="text"
                isfrezz={selectedSuggestion?.name}
                className="!w-full"
                defaultValue={selectedSuggestion?.name}
                registerOptions={{ required: "Activity name is required" }}
                errorMessage={errors?.name?.message}
              />
            )}
          </div>

          <div className="w-full flex flex-col justify-between gap-[20px] px-[10px] py-[20px] rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
            <span>Enter No Of Persons</span>
            <div className="w-full flex flex-row gap-[20px] flex-wrap md:flex-wrap">
              <InputBox
                id="adult"
                label="Adult"
                register={register}
                type="number"
                defaultValue={itinerariesDetails?.adult || 0}
                className="!"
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
                bg="!bg-secondery"
              />
            </div>
          </div>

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
              registerOptions={{ required: "Activity date is required" }}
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
              registerOptions={{ required: "Activity start is required" }}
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
              defaultValue="14:00"
              registerOptions={{ required: "Activity end is required" }}
              errorMessage={errors?.end?.message}
            />
          </div>

          <div className="w-full flex flex-col gap-[20px] px-[10px] py-[20px] pb-[40px] rounded-[20px]">
            <Editor control={control} id="description" title="Description" />
          </div>

          <div className="flex justify-between flex-wrap md:flex-nowrap">
            <Button
              onClick={onSave}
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

export default ActivityForm;
