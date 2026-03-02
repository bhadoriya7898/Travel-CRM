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
      <div className="w-full flex flex-col gap-4 min-w-0">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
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
            className="w-full"
          />
        </div>

        <div className="w-full flex flex-col gap-4 p-4 rounded-2xl bg-secondery min-w-0">
          <span>Enter No Of Persons</span>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
            <InputBox
              id="adult"
              label="Adult"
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
              label="Child"
              register={register}
              type="number"
              defaultValue={defaultData?.child || 0}
              className="w-full"
              bg="!bg-secondery"
              registerOptions={{ min: 0, valueAsNumber: true }}
              errorMessage={errors?.child?.message}
            />
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 bg-secondery p-4 rounded-2xl min-w-0">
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
            className="w-full"
            bg="!bg-secondery"
            defaultValue={defaultData?.end}
            registerOptions={{ required: "Activity end is required" }}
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
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-auto justify-center"
          >
            Submit
          </Button>
        </div>
      </div>
    </form>
  );
};

export default EditActivityForm;
