import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import ActiveToggleButton from "../../../ui/ActiveToggleButton";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";
import FileDropper from "../../../ui/FilesDropper";

const AddPackageTheme = ({ onChange, branch }) => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };

      const res = await axiosInstance.post(
        "admin-settings/package-theme/create",
        payload,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(res.data.message);
      onChange();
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
            Add Package Theme
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Theme Name"
            id="name"
            register={register}
            registerOptions={{ required: "Theme name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Details..."
            className="w-full"
            bg="bg-white"
          />

          <FileDropper
            setValue={setValue}
            register={register}
            name="image"
            multiple={false}
          />

          <ActiveToggleButton
            className="w-full"
            id="status"
            register={register}
            control={control}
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

const EditPackageTheme = ({ onChange, branch, defaultData }) => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      name: "",
      status: "inactive",
      image: "",
    },
  });

  useEffect(() => {
    if (defaultData) {
      reset(defaultData);
    }
  }, [defaultData, reset]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };

      const res = await axiosInstance.post(
        "admin-settings/package-theme/create",
        payload
      );
      toast.success(res.data.message);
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
            Edit Package Theme
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <InputBox
            label="Theme Name"
            id="name"
            register={register}
            registerOptions={{ required: "Theme name is required" }}
            errorMessage={errors?.name?.message}
            type="text"
            placeholder="Details..."
            className="w-full"
            bg="bg-white"
          />

          <FileDropper
            setValue={setValue}
            register={register}
            name="image"
            multiple={false}
            accept="image/*"
          />

          <ActiveToggleButton
            className="w-full"
            id="status"
            register={register}
            control={control}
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

export { AddPackageTheme, EditPackageTheme };
