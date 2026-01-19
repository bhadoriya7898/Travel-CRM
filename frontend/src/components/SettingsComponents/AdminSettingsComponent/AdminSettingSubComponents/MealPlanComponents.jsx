import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";

const AddMealPlan = ({ onChange, branch, fetchMealPlanDetails }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      branch: "",
      name: "",
      status: "",
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch,
      };
      const res = await axiosInstance.post(
        "admin-settings/meal-plan/create",
        payload
      );
      toast.success(res.data.message);
      onChange();
      fetchMealPlanDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Add Meal Plan
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Meal Name"
            id="name"
            register={register}
            registerOptions={{ required: "Meal name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Dinner"
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            id="status"
            control={control}
            className="w-full"
            register={register}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
          <Button
            onClick={onChange}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

const EditMealPlan = ({ onChange, data, branch, fetchMealPlanDetails }) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: { ...data },
  });

  const onFormSubmit = async (formData) => {
    try {
      const payload = {
        ...formData,
        branch,
      };
      const res = await axiosInstance.put(
        "admin-settings/meal-plan/update",
        payload
      );
      toast.success(res.data.message);
      onChange();
      fetchMealPlanDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Meal Plan
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Meal Name"
            id="name"
            register={register}
            registerOptions={{ required: "Meal name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Dinner"
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            id="status"
            control={control}
            className="w-full"
            register={register}
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
          <Button
            onClick={onChange}
            className="border-1 border-border-color !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%] justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export { AddMealPlan, EditMealPlan };
