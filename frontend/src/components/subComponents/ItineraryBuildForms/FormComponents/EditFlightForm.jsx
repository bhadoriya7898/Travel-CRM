import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";

const EditFlightForm = ({
  defaultData,
  selectedDate,
  updateFlight,
  onClose,
  fetchItinerary,
  itinerariesDetails,
}) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { ...defaultData } });

  const isAutoInserted = defaultData?.insertionType === "auto";

  const onFormSubmit = async (data) => {
    const payload = {
      data: { ...data },
      day: selectedDate,
    };
    console.log(payload);
    try {
      const res = await updateFlight(data._id, payload);
      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }
      toast.success(res.data.message);
      fetchItinerary();
      onClose();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update flight");
    }
  };

  const minMaxDate = selectedDate
    ? new Date(selectedDate).toISOString().split("T")[0]
    : "";
  const endDateMax = itinerariesDetails?.endDate
    ? new Date(itinerariesDetails.endDate).toISOString().split("T")[0]
    : "";

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-4 min-w-0">
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-0">
          <InputBox
            id="name"
            label="Flight Name"
            register={register}
            type="text"
            isfrezz={isAutoInserted}
            placeholder="Indigo Airline"
            defaultValue={defaultData?.name}
            className="w-full"
            registerOptions={{ required: "Flight name is required" }}
            errorMessage={errors?.name?.message}
          />

          <InputBox
            id="flightNumber"
            label="Flight Number"
            register={register}
            type="text"
            isfrezz={isAutoInserted}
            placeholder="F164800"
            defaultValue={defaultData?.flightNumber}
            className="w-full"
            registerOptions={{ required: "Flight number is required" }}
            errorMessage={errors?.flightNumber?.message}
          />

          <InputBox
            id="type"
            label="Flight Type"
            register={register}
            type="text"
            isfrezz={isAutoInserted}
            placeholder="Business"
            defaultValue={defaultData?.type}
            className="w-full"
            registerOptions={{ required: "Flight class is required" }}
            errorMessage={errors?.type?.message}
          />
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          <InputBox
            id="from"
            label="From"
            register={register}
            type="date"
            defaultValue={defaultData?.from}
            min={minMaxDate}
            max={minMaxDate}
            className="w-full"
            registerOptions={{ required: "Flight from date is required" }}
            errorMessage={errors?.from?.message}
            isfrezz={isAutoInserted}
          />

          <InputBox
            id="to"
            label="To"
            register={register}
            type="date"
            defaultValue={defaultData?.to}
            min={minMaxDate}
            max={endDateMax}
            className="w-full"
            registerOptions={{ required: "Flight to date is required" }}
            errorMessage={errors?.to?.message}
            isfrezz={isAutoInserted}
          />

          <InputBox
            id="adult"
            label="No of Adult"
            register={register}
            type="number"
            defaultValue={defaultData?.adult || 0}
            className="w-full"
            bg="bg-white"
            registerOptions={{
              required: "Number of adults is required",
              valueAsNumber: true,
              min: 0,
            }}
            errorMessage={errors?.adult?.message}
            isfrezz={isAutoInserted}
          />

          <InputBox
            id="child"
            label="Number Of Child"
            register={register}
            type="number"
            defaultValue={defaultData?.child || 0}
            className="w-full"
            bg="bg-white"
            registerOptions={{
              required: "Number of childs are required",
              valueAsNumber: true,
              min: 0,
            }}
            errorMessage={errors?.child?.message}
            isfrezz={isAutoInserted}
          />
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
          <InputBox
            id="date"
            label="Date"
            register={register}
            type="date"
            defaultValue={defaultData?.date}
            min={minMaxDate}
            max={minMaxDate}
            className="w-full"
            bg="!bg-secondery"
            registerOptions={{ required: "Flight date is required" }}
            errorMessage={errors?.date?.message}
          />

          <InputBox
            id="start"
            label="Start"
            register={register}
            type="time"
            defaultValue={defaultData?.start}
            className="w-full"
            bg="!bg-secondery"
            registerOptions={{ required: "Flight start is required" }}
            errorMessage={errors?.start?.message}
          />

          <InputBox
            id="end"
            label="End"
            register={register}
            type="time"
            defaultValue={defaultData?.end}
            className="w-full"
            bg="!bg-secondery"
            registerOptions={{ required: "Flight end is required" }}
            errorMessage={errors?.end?.message}
          />
        </div>

        <div className="w-full flex flex-col gap-4 py-4 rounded-2xl min-w-0">
          <Editor
            control={control}
            id="description"
            title="Description"
            value={defaultData?.description || ""}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end gap-3 min-w-0">
          <Button
            type="button"
            onClick={onClose}
            className="bg-transparent border-primary border-1 text-primary w-full sm:w-auto justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-auto justify-center"
          >
            Update
          </Button>
        </div>
      </div>
    </form>
  );
};

export default EditFlightForm;
