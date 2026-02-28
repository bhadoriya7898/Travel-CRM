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

  const onFormSubmit = async (formData) => {
    try {
      const res = await axiosInstance.put(
        "/organisation-settings/update",
        formData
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
        className="
          w-full 
          max-w-[600px] 
          mx-auto
          bg-white 
          rounded-[24px] 
          p-4 sm:p-6 
          flex flex-col 
          gap-8
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="font-outfit font-bold text-xl sm:text-2xl text-text-primary">
            Edit Organisation Settings
          </h1>
          <Button type="button" onClick={onChange}>
            X
          </Button>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-5 w-full">

          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
              registerOptions={{ required: "Email is required" }}
              errorMessage={errors?.email?.message}
              type="email"
              placeholder="Enter your email"
              className="w-full"
              bg="bg-white"
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
              registerOptions={{ required: "Address is required" }}
              errorMessage={errors?.address?.message}
              type="text"
              placeholder="Enter your address"
              className="w-full"
              bg="bg-white"
            />
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputBox
              label="State"
              id="state"
              register={register}
              registerOptions={{ required: "State is required" }}
              errorMessage={errors?.state?.message}
              type="text"
              placeholder="Enter state name"
              className="w-full"
              bg="bg-white"
            />

            <InputBox
              label="Country"
              id="country"
              register={register}
              registerOptions={{ required: "Country is required" }}
              errorMessage={errors?.country?.message}
              type="text"
              placeholder="Enter country name"
              className="w-full"
              bg="bg-white"
            />
          </div>

          {/* GST */}
          <InputBox
            label="GSTN"
            id="gstn"
            register={register}
            registerOptions={{ required: "GSTIN is required" }}
            errorMessage={errors?.gstn?.message}
            type="text"
            placeholder="Enter GST number"
            className="w-full uppercase"
            bg="bg-white"
          />
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Button
            type="button"
            onClick={onChange}
            className="border border-border-color w-full sm:w-1/2 justify-center"
          >
            Cancel
          </Button>

          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-1/2 justify-center"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export { EditOrganisation };