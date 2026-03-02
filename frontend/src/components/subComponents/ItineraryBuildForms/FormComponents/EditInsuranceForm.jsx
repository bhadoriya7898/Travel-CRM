import { useForm } from "react-hook-form";
import Editor from "../../../majorComponent/Editor";
import InputBox from "../../../ui/InputBox";
import Selector from "../../../ui/Selector";
import Button from "../../../ui/Button";
import { toast } from "react-toastify";

const EditInsuranceForm = ({
  defaultData,
  selectedDate,
  updateInsurance,
  onClose,
  fetchItinerary,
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
      const res = await updateInsurance(data._id, payload);
      if (!res.data.success) {
        toast.error(res.data.message);
        return;
      }
      toast.success(res.data.message);
      fetchItinerary();
      onClose();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update insurance");
    }
  };

  const minMaxDate = selectedDate
    ? new Date(selectedDate).toISOString().split("T")[0]
    : "";

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <div className="w-full flex flex-col gap-4 min-w-0">
        <div className="w-full grid grid-cols-1 gap-4 min-w-0">
          <InputBox
            id="name"
            label="Insurance Name"
            register={register}
            type="text"
            isfrezz={isAutoInserted}
            placeholder="Insurance Name"
            defaultValue={defaultData?.name}
            className="w-full"
            registerOptions={{ required: "Insurance name is required" }}
            errorMessage={errors?.name?.message}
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
            registerOptions={{ required: "Insurance date is required" }}
            errorMessage={errors?.date?.message}
          />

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
            isfrezz={isAutoInserted}
          />

          <InputBox
            id="child"
            label="No Of Child"
            register={register}
            type="number"
            defaultValue={defaultData?.child || 0}
            className="w-full"
            bg="!bg-secondery"
            registerOptions={{ valueAsNumber: true, min: 0 }}
            errorMessage={errors?.child?.message}
            isfrezz={isAutoInserted}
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

export default EditInsuranceForm;
