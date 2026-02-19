import { useForm } from "react-hook-form";
import Editor from "../../../majorComponent/Editor";
import InputBox from "../../../ui/InputBox";
import Selector from "../../../ui/Selector";
import Button from "../../../ui/Button";
import { toast } from "react-toastify";

const EditActivityForm = ({
  defaultData,
  selectedDate,
  updateActivity,
  onClose,
  fetchItinerary,
}) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { ...defaultData } });

  const onFormSubmit = async (data) => {
    const payload = {
      data: { ...data },
      day: selectedDate,
    };
    console.log(payload);
    try {
      const res = await updateActivity(data._id, payload);
      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }
      toast.success(res.data.message);
      fetchItinerary();
      onClose();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update activity");
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-row gap-[20px] justify-between flex-wrap md:flex-wrap">
          <InputBox
            id="name"
            label="Activity Name"
            register={register}
            type="text"
            isfrezz={defaultData.insertionType === "auto"}
            placeholder="Activity Name"
            defaultValue={defaultData?.name}
            registerOptions={{ required: "Activity name is required" }}
            errorMessage={errors?.name?.message}
          />
        </div>

        <div className="w-full flex flex-col justify-between gap-[20px] px-[10px] py-[20px] rounded-[20px] bg-secondery flex-wrap md:flex-wrap">
          <span>Enter No Of Persons</span>
          <div className="w-full flex flex-row justify-between gap-[20px] flex-wrap md:flex-wrap">
            <InputBox
              id="adult"
              label="Adult"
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
              label="Child"
              register={register}
              type="number"
              defaultValue={defaultData?.child || 0}
              bg="!bg-secondery"
              registerOptions={{ min: 0, valueAsNumber: true }}
              errorMessage={errors?.child?.message}
            />
          </div>
        </div>

        <div className="w-full flex flex-row justify-between gap-[20px] bg-secondery px-[10px] py-[15px] rounded-[20px] flex-wrap md:flex-nowrap">
          <InputBox
            id="date"
            label="Date"
            register={register}
            type="date"
            placeholder="Select Date"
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
            defaultValue={defaultData?.start}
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
            defaultValue={defaultData?.end}
            registerOptions={{ required: "Activity end is required" }}
            errorMessage={errors?.end?.message}
          />
        </div>

        <div className="w-full flex flex-col gap-[20px] py-[20px] pb-[40px] rounded-[20px]">
          <Editor
            control={control}
            id="description"
            title="Description"
            value={defaultData?.description || ""}
          />
        </div>
        <div className="flex justify-between flex-wrap md:flex-nowrap">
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
  );
};

export default EditActivityForm;
