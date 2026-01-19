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
      onClose();
      fetchItinerary();
      toast.success(res.data.message);
    } catch (error) {
      console.log(error);
      toast.error("Failed to update transport");
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
          <InputBox
            id="type"
            label="Transport Type"
            register={register}
            type="text"
            defaultValue={transferType}
            isfrezz={true}
          />

          <InputBox
            id="name"
            label="Transport Name"
            register={register}
            type="text"
            isfrezz={defaultData.insertionType === "auto"}
            placeholder="Transport Name"
            registerOptions={{ required: "Transport name is required" }}
            errorMessage={errors?.name?.message}
          />
        </div>

        {/* Static conditional rendering based on frozen type */}
        {transferType === "PVT" ? (
          <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
            <InputBox
              id="vehicleCost"
              label="Vehicle Cost"
              register={register}
              type="number"
              defaultValue={
                defaultData?.vehicleCost || defaultData?.price?.vehicleCost || 0
              }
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
          <div className="w-full flex flex-col justify-between gap-[20px] px-[10px] py-[20px] rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
            <span>Enter No Of Persons</span>
            <div className="w-full flex flex-row justify-between gap-[20px] flex-wrap md:flex-wrap">
              <InputBox
                id="adult"
                label="No of Adult"
                register={register}
                type="number"
                defaultValue={defaultData?.adult || 0}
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
                bg="!bg-secondery"
                registerOptions={{ valueAsNumber: true, min: 0 }}
                errorMessage={errors?.child?.message}
              />
            </div>
          </div>
        ) : null}

        <div className="w-full flex flex-row justify-between gap-[20px] bg-secondery px-[10px] py-[15px] rounded-[20px] flex-wrap md:flex-nowrap">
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
            className="!w-full"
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
            className="!w-full"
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
            className="!w-full"
            bg="!bg-secondery"
            registerOptions={{ required: "Transport end is required" }}
            errorMessage={errors?.end?.message}
          />
        </div>

        <div className="w-full flex flex-col gap-[20px] py-[20px] pb-[40px] rounded-[20px]">
          <Editor control={control} id="description" title="Description" />
        </div>

        <div className="flex justify-between flex-wrap md:flex-nowrap">
          <Button
            type="button"
            onClick={onClose}
            className="bg-transparent border-primary border-1 text-primary !w-fit"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white !w-fit"
          >
            Update
          </Button>
        </div>
      </div>
    </form>
  );
};

export default EditTransportationForm;
