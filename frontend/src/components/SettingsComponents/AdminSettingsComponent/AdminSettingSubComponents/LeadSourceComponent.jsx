import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";

const AddLeadSource = ({ onChange, branch, reFetchData }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };

      const res = await axiosInstance.post(
        "admin-settings/lead-source/create",
        payload
      );
      toast.success(res.data.message);
      onChange();
      reFetchData();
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
            Add Lead Source
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Name"
            id="name"
            register={register}
            registerOptions={{ required: "Name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Agent"
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            control={control}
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

const EditLeadSource = ({ onChange, branch, reFetchData, defaultData }) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      _id: defaultData?._id || "",
      name: defaultData?.name || "",
      status: defaultData?.status || "inactive",
    },
  });

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };

      const res = await axiosInstance.put(
        "admin-settings/lead-source/update",
        payload
      );
      toast.success(res.data.message);
      onChange();
      reFetchData();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (defaultData) {
      reset(defaultData);
    }
  }, [defaultData, reset]);

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Lead Source
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Name"
            id="name"
            register={register}
            registerOptions={{ required: "Name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Agent"
            className="w-full"
            bg="bg-white"
          />
          <ActiveToggleButton
            className="w-full"
            id="status"
            control={control}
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

export { AddLeadSource, EditLeadSource };
