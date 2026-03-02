import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Editor from "../../../majorComponent/Editor";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";

const EditTransportationForm = ({
  defaultData,
  selectedDate,
  updateTransport,
  onClose,
  fetchItinerary,
}) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { ...defaultData } });

  const transferType = defaultData?.type;

  const onFormSubmit = async (data) => {
    const payload = {
      data: { ...data },
      day: selectedDate,
    };
    console.log(payload);
    try {
      const res = await updateTransport(data._id, payload);
      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }
      toast.success(res.data.message);
      fetchItinerary();
      onClose();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update transport");
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-4 min-w-0">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
          <InputBox
            id="type"
            label="Transport Type"
            register={register}
            type="text"
            defaultValue={transferType}
            className="w-full"
            isfrezz={true}
          />

          <InputBox
            id="name"
            label="Transport Name"
            register={register}
            type="text"
            isfrezz={defaultData.insertionType === "auto"}
            placeholder="Transport Name"
            className="w-full"
            registerOptions={{ required: "Transport name is required" }}
            errorMessage={errors?.name?.message}
          />
        </div>

        {/* Static conditional rendering based on frozen type */}
        {transferType === "PVT" ? (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
            <InputBox
              id="vehicleCost"
              label="Vehicle Cost"
              register={register}
              type="number"
              defaultValue={
                defaultData?.vehicleCost || defaultData?.price?.vehicleCost || 0
              }
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Vehicle cost is required",
                valueAsNumber: true,
                min: 0,
              }}
              errorMessage={errors?.vehicleCost?.message}
            />
            <InputBox
              id="capacity"
              label="Vehicle Capacity"
              register={register}
              type="number"
              defaultValue={
                defaultData?.capacity || defaultData?.price?.capacity || 0
              }
              className="w-full"
              bg="bg-white"
              registerOptions={{
                required: "Vehicle capacity is required",
                valueAsNumber: true,
                min: 1,
              }}
              errorMessage={errors?.capacity?.message}
            />
          </div>
        ) : transferType === "SIC" ? (
          <div className="w-full flex flex-col gap-4 p-4 rounded-2xl bg-secondery min-w-0">
            <span>Enter No Of Persons</span>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <InputBox
                id="adult"
                label="No of Adult"
                register={register}
                type="number"
                defaultValue={defaultData?.adult || 0}
                className="w-full"
                bg="!bg-secondery"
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
                defaultValue={defaultData?.child || 0}
                className="w-full"
                bg="!bg-secondery"
                registerOptions={{ valueAsNumber: true, min: 0 }}
                errorMessage={errors?.child?.message}
              />
            </div>
          </div>
        ) : null}

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
          <InputBox
            id="date"
            label="Date"
            register={register}
            type="date"
            defaultValue={defaultData?.date}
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
            className="w-full"
            bg="!bg-secondery"
            registerOptions={{ required: "Transport date is required" }}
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
            registerOptions={{ required: "Transport start is required" }}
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
            registerOptions={{ required: "Transport end is required" }}
            errorMessage={errors?.end?.message}
          />
        </div>

        <div className="w-full flex flex-col gap-4 py-4 rounded-2xl min-w-0">
          <Editor control={control} id="description" title="Description" />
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

export default EditTransportationForm;
