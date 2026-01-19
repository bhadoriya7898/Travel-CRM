import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../../utils/axiosInstance";
import Button from "../../../ui/Button";
import InputBox from "../../../ui/InputBox";
import ModalContainer from "../../../ui/ModalContainer";

const AddSupplier = ({ onChange, branch, fetchSupplierDetails }) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmit = async (supplierData) => {
    try {
      const payload = {
        ...supplierData,
        branch: branch,
      };
      const { data } = await axiosInstance.post(
        "admin-settings/supplier/create",
        payload
      );
      if (!data.success) {
        toast.error("Failed to add supplier. Please try again");
        return;
      }
      toast.success(data.message);
      onChange();
      fetchSupplierDetails();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      console.log(errorMessage);
      toast.error("Failed to add supplier. Please try again");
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
            Add Supplier
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="City"
              id="city"
              register={register}
              registerOptions={{ required: "City is required" }}
              errorMessage={errors?.city?.message}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
            />
            <InputBox
              label="Company"
              id="companyName"
              register={register}
              type="text"
              placeholder="Unicorn Teach"
              registerOptions={{ required: "Company name is required" }}
              errorMessage={errors?.companyName?.message}
              className="w-full"
              bg="bg-white"
            />
          </span>

          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="Enter First Name"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "First name is required" }}
              errorMessage={errors?.firstName?.message}
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Enter Last Name"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Last name is required" }}
              errorMessage={errors?.lastName?.message}
            />
          </span>
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="Enter your email"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Email is required" }}
              errorMessage={errors?.email?.message}
            />
            <InputBox
              label="Phone"
              id="mobile"
              register={register}
              type="Number"
              placeholder="Enter your phone"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Phone is required" }}
              errorMessage={errors?.mobile?.message}
            />
          </span>
          <InputBox
            label="Address"
            id="address"
            register={register}
            type="text"
            placeholder="Sky Corporate, Indore"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Address is required" }}
            errorMessage={errors?.address?.message}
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

const EditSupplier = ({ onChange, data, branch, fetchSupplierDetails }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm();

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const onFormSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch,
      };
      const res = await axiosInstance.put(
        "admin-settings/supplier/update",
        payload
      );
      toast.success(res.data.message);

      onChange();
      fetchSupplierDetails();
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
        className="w-[561px]  bg-white  rounded-[40px] p-[20px] flex flex-col gap-[59px] "
      >
        <div className="flex flex-row justify-between items-center">
          <h1 className="font-outfit font-bold text-[32px] text-text-primary">
            Edit Supplier
          </h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <div className="flex flex-col gap-[22px] w-full">
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="City"
              id="city"
              register={register}
              type="text"
              placeholder="Indore"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "City name is required" }}
              errorMessage={errors?.city?.message}
            />
            <InputBox
              label="Company"
              id="companyName"
              register={register}
              type="text"
              placeholder="Unicorn Teach"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Company name is required" }}
              errorMessage={errors?.companyName?.message}
            />
          </span>

          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="First Name"
              id="firstName"
              register={register}
              type="text"
              placeholder="Enter First Name"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "First name is required" }}
              errorMessage={errors?.firstName?.message}
            />
            <InputBox
              label="Last Name"
              id="lastName"
              register={register}
              type="text"
              placeholder="Enter Last Name"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Last name is required" }}
              errorMessage={errors?.lastName?.message}
            />
          </span>
          <span className="w-full flex flex-row gap-[22px] justify-between">
            <InputBox
              label="Email"
              id="email"
              register={register}
              type="email"
              placeholder="Enter your email"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Email  is required" }}
              errorMessage={errors?.email?.message}
            />
            <InputBox
              label="Phone*"
              id="mobile"
              register={register}
              type="Number"
              placeholder="Enter your mobile"
              className="w-full"
              bg="bg-white"
              registerOptions={{ required: "Mobile  is required" }}
              errorMessage={errors?.mobile?.message}
            />
          </span>
          <InputBox
            label="Address"
            id="address"
            register={register}
            type="text"
            placeholder="Enter your address"
            className="w-full"
            bg="bg-white"
            registerOptions={{ required: "Address  is required" }}
            errorMessage={errors?.address?.message}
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

export { AddSupplier, EditSupplier };
