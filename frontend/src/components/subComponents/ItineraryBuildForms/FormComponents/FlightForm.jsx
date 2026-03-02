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
    <div className="flex flex-col gap-5 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 min-w-0">
        <h1 className="font-outfit font-medium text-xl sm:text-2xl lg:text-3xl">
          Flight in <span className="text-primary">Day {day}</span>
        </h1>
        <Button onClick={handleResetForm} className="w-full sm:w-auto bg-red-600 text-white justify-center">
          Reset
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="w-full flex flex-col gap-4 min-w-0">
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-0">
            <InputBox
              id="name"
              label="Flight Name"
              register={register}
              type="text"
              placeholder="Indigo Airline"
              className="w-full"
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
              className="w-full"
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
              className="w-full"
              registerOptions={{
                required: "Flight class is required",
              }}
              errorMessage={errors?.type?.message}
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
            <InputBox
              id="from"
              label="From"
              register={register}
              type="date"
              min={minMaxDate}
              max={minMaxDate}
              defaultValue={minMaxDate}
              placeholder="--"
              className="w-full"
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
              className="w-full"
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
              className="w-full"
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
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Number of childs are required",
                valueAsNumber: true,
                min: 0,
              }}
              errorMessage={errors?.child?.message}
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
            <InputBox
              id="date"
              label="Date"
              register={register}
              type="date"
              min={minMaxDate}
              max={minMaxDate}
              defaultValue={minMaxDate}
              placeholder="--"
              className="w-full"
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
              className="w-full"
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
              className="w-full"
              bg="!bg-secondery"
              defaultValue="02:00"
              registerOptions={{
                required: "Flight end is required",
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

export default FlightForm;
