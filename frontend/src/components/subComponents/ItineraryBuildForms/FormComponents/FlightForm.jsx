/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";

const FlightForm = ({
  onSave,
  day = 1,
  selectedDate,
  itinerariesDetails,
  postFlight,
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

  const setDatesAndPersons = () => {
    if (selectedDate) {
      const dateStr = new Date(selectedDate).toISOString().split("T")[0];
      setValue("from", dateStr);
      setValue("to", dateStr);
      setValue("date", dateStr);
    }
    setValue("adult", itinerariesDetails?.adult || 0);
    setValue("child", itinerariesDetails?.child || 0);
  };

  const handleResetForm = () => {
    reset();
    setDatesAndPersons();
  };

  useEffect(() => {
    if (selectedDate) {
      handleResetForm();
    }
  }, [selectedDate, itinerariesDetails]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        data: { ...data },
        day: selectedDate,
        insertionType: "manual",
      };
      console.log(payload);

      const { data: res } = await postFlight(payload);

      if (!res.success) {
        toast.error(res.message || "Failed to add flight");
        return;
      }

      toast.success(res.message || "Flight added successfully");
      handleResetForm();
      onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add flight. Please try again.");
    }
  };

  const minMaxDate = selectedDate
    ? new Date(selectedDate).toISOString().split("T")[0]
    : "";
  const endDateMax = itinerariesDetails?.endDate
    ? new Date(itinerariesDetails.endDate).toISOString().split("T")[0]
    : "";

  return (
    <div className="flex flex-col gap-[30px] flex-wrap">
      <div className="flex justify-between">
        <h1 className="font-outfit font-medium text-[28px]">
          Flight in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="bg-red-600 text-white">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-[20px]">
          <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
            <InputBox
              id="name"
              label="Flight Name"
              register={register}
              type="text"
              placeholder="Indigo Airline"
              className="!w-full"
              registerOptions={{
                required: "Flight name is required",
              }}
              errorMessage={errors?.name?.message}
            />

            <InputBox
              id="flightNumber"
              label="Flight Number"
              register={register}
              type="text"
              placeholder="F164800"
              className="!w-full"
              registerOptions={{
                required: "Flight number is required",
              }}
              errorMessage={errors?.flightNumber?.message}
            />

            <InputBox
              id="type"
              label="Flight Type"
              register={register}
              type="text"
              placeholder="Business"
              className="!w-full"
              registerOptions={{
                required: "Flight class is required",
              }}
              errorMessage={errors?.type?.message}
            />
          </div>

          <div className="w-full flex flex-row justify-between gap-[20px] flex-wrap md:flex-nowrap">
            <InputBox
              id="from"
              label="From"
              register={register}
              type="date"
              min={minMaxDate}
              max={minMaxDate}
              defaultValue={minMaxDate}
              placeholder="--"
              className="!w-full"
              registerOptions={{
                required: "Flight from date is required",
              }}
              errorMessage={errors?.from?.message}
            />

            <InputBox
              id="to"
              label="To"
              register={register}
              type="date"
              min={minMaxDate}
              max={endDateMax}
              defaultValue={minMaxDate}
              placeholder="--"
              className="!w-full"
              registerOptions={{
                required: "Flight to date is required",
              }}
              errorMessage={errors?.to?.message}
            />

            <InputBox
              id="adult"
              label="No of Adult"
              register={register}
              type="number"
              defaultValue={itinerariesDetails?.adult || 0}
              bg="bg-white"
              registerOptions={{
                required: "Number of adults is required",
                valueAsNumber: true,
                min: 0,
              }}
              errorMessage={errors?.adult?.message}
            />

            <InputBox
              id="child"
              label="Number Of Child"
              register={register}
              type="number"
              defaultValue={itinerariesDetails?.child || 0}
              bg="bg-white"
              registerOptions={{
                required: "Number of childs are required",
                valueAsNumber: true,
                min: 0,
              }}
              errorMessage={errors?.child?.message}
            />
          </div>

          <div className="w-full flex flex-row justify-between gap-[20px] bg-secondery px-[10px] py-[15px] rounded-[20px] flex-wrap md:flex-nowrap">
            <InputBox
              id="date"
              label="Date"
              register={register}
              type="date"
              min={minMaxDate}
              max={minMaxDate}
              defaultValue={minMaxDate}
              placeholder="--"
              className="!w-full"
              bg="!bg-secondery"
              registerOptions={{
                required: "Flight date is required",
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
                required: "Flight start is required",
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
                required: "Flight end is required",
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

export default FlightForm;
