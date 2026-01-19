import { useEffect } from "react";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import ModalContainer from "../ui/ModalContainer";
import { useForm } from "react-hook-form";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

const EditOrganisation = ({ onChange, data, fetchOrganizationDetails }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: {
      _id: "",
      name: "",
      email: "",
      mobile: "",
      address: "",
      gstn: "",
      state: "",
      country: "",
    },
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const onFormSubmit = async (data) => {
    try {
      const res = await axiosInstance.put(
        "/organisation-settings/update",
        data
      );
      toast.success(res.data.message);
      onChange();
      fetchOrganizationDetails();
    } catch (error) {
      console.error("Error edit org:", error);
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Organisation settings
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="Organisation Name"
              id="name"
              register={register}
              registerOptions={{ required: "Organisation name is required" }}
              errorMessage={errors?.name?.message}
              type="text"
              placeholder="Enter organisation name"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Email"
              id="email"
              register={register}
              registerOptions={{ required: "Email  is required" }}
              errorMessage={errors?.email?.message}
              type="email"
              placeholder="Enter your email"
              className="w-full"
              bg="bg-white"
            />
          </span>

          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="Phone"
              id="mobile"
              register={register}
              registerOptions={{ required: "Phone is required" }}
              errorMessage={errors?.mobile?.message}
              type="text"
              placeholder="Enter phone number"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Address"
              id="address"
              register={register}
              registerOptions={{ required: "Address  is required" }}
              errorMessage={errors?.address?.message}
              type="text"
              placeholder="Enter your address"
              className="w-full"
              bg="bg-white"
            />
          </span>
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="State"
              id="state"
              register={register}
              type="text"
              registerOptions={{ required: "State is required" }}
              errorMessage={errors?.state?.message}
              placeholder="Enter state name"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Country"
              id="country"
              register={register}
              registerOptions={{ required: "Country  is required" }}
              errorMessage={errors?.country?.message}
              type="text"
              placeholder="Enter country name"
              className="w-full"
              bg="bg-white"
            />
          </span>
          <InputBox
            label="GSTN"
            id="gstn"
            register={register}
            registerOptions={{ required: "GSTIN  is required" }}
            errorMessage={errors?.gstn?.message}
            type="text"
            placeholder="Enter gst no."
            className="w-full uppercase"
            bg="bg-white"
          />
        </div>

        <div className="flex justify-end w-full gap-[10px]">
          <Button
            onClick={onChange}
            className="border-1  border-border-color  !w-[50%] justify-center"
          >
            Cancel
          </Button>
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-center text-white !w-[50%]  justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export { EditOrganisation };
