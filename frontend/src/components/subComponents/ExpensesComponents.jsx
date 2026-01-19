import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";
import ModalContainer from "../ui/ModalContainer";
import Button from "../ui/Button";
import Selector from "../ui/Selector";
import InputBox from "../ui/InputBox";
import TextAreaBox from "../ui/TextAreaBox";
import ActiveToggleButton from "../ui/ActiveToggleButton";

const AddExpensesCard = ({ onChange, branch, reFetchData }) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFromSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        branch: branch._id,
      };

      const res = await axiosInstance.post("expenses/create", payload);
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
        onSubmit={handleSubmit(onFromSubmit)}
        className="flex flex-col min-h-[561px] w-[697px] bg-white rounded-[40px] p-[20px] gap-[59px]"
      >
        <div className="flex flex-row justify-between items-center">
          <span className="font-outfit font-medium text-[32px]">
            Add Expenses
          </span>
          <span onClick={onChange}>
            <Button>X</Button>
          </span>
        </div>
        <div className="flex flex-col gap-[22px]">
          <Selector
            control={control}
            id={"paymentType"}
            label="Payment Type"
            register={register}
            setValue={setValue}
            options={[
              { label: "Paytm", value: "Paytm" },
              { label: "Gpay", value: "Gpay" },
              { label: "Paypal", value: "Paypal" },
            ]}
            className={"!w-full"}
            required={false}
          />

          <InputBox
            id={"amount"}
            label={"Amount"}
            register={register}
            registerOptions={{ required: "Amount is required" }}
            errorMessage={errors?.amount?.message}
            placeholder="2000"
            type="number"
            className={"!w-full"}
            bg="bg-white"
          />
          <InputBox
            id="date"
            type="date"
            label={"Select Date"}
            placeholder="DD-MM-YYYY"
            register={register}
            registerOptions={{ required: "Date is required" }}
            errorMessage={errors?.date?.message}
            className="!w-full"
            bg="bg-white"
          />
          <Selector
            control={control}
            id={"status"}
            label="Status"
            register={register}
            setValue={setValue}
            options={[
              { label: "Paid", value: "Paid" },
              { label: "Pending", value: "Pending" },
            ]}
            className={"!w-full"}
            required={false}
          />

          <TextAreaBox
            id={"remark"}
            label={"Remark"}
            register={register}
            placeholder="Remark ..."
            type="text"
            registerOptions={{ required: "Remark is required" }}
            errorMessage={errors?.remark?.message}
          />
          <ActiveToggleButton
            className="w-full"
            id={"statusToggle"}
            register={register}
            control={control}
          />
        </div>
        <div className="flex flex-row">
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white"
          >
            Save
          </Button>
        </div>
      </form>
    </ModalContainer>
  );
};

export { AddExpensesCard };
