import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import InputBox from "../../ui/InputBox";
import { toast } from "react-toastify";

const EditActivityPrice = ({
  defaultData = {},
  updateActivityPrice,
  onClose,
  onSubmitSuccess,
}) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      adultRate: defaultData.price?.adultRate || 0,
      childRate: defaultData.price?.childRate || 0,
      markup: defaultData.markup || 0,
    },
  });

  const watchAll = watch();

  const calculatePreview = () => {
    const net =
      (Number(watchAll.adultRate) || 0) * (Number(defaultData.adult) || 0) +
      (Number(watchAll.childRate) || 0) * (Number(defaultData.child) || 0);
    const gross = net + (net * (Number(watchAll.markup) || 0)) / 100;
    return { net, gross };
  };

  const { net, gross } = calculatePreview();

  const onFormSubmit = async (data) => {
    const numData = Object.fromEntries(
      Object.entries(data).map(([k, v]) => [k, Number(v) || 0])
    );
    if (defaultData.adult === 0 && "adultRate" in numData) {
      numData.adultRate = 0;
    }
    if (defaultData.child === 0 && "childRate" in numData) {
      numData.childRate = 0;
    }

    const payload = {
      data: { ...numData },
      markup: numData.markup,
      day: defaultData.day,
    };

    const { data: res } = await updateActivityPrice(defaultData._id, payload);
    if (!res.success) {
      toast.error("Activity price updation failed!");
      return;
    }
    toast.success(res.message);
    onSubmitSuccess();
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="w-[561px] bg-white rounded-[40px] p-[20px] flex flex-col gap-[40px]"
    >
      <div className="flex justify-between items-center">
        <h1 className="font-outfit font-bold text-[28px] text-text-primary">
          Edit Activity Pricing
        </h1>
        <Button type="button" onClick={onClose}>
          X
        </Button>
      </div>

      <div className="flex flex-col gap-[22px]">
        <InputBox
          id="adultRate"
          label="Per Adult Cost*"
          register={register}
          type="number"
          placeholder="Enter Per Adult Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.adult || 0}
        </InputBox>
        <InputBox
          id="childRate"
          label="Per Child Cost*"
          register={register}
          type="number"
          placeholder="Enter Per Child Cost"
          className="w-full !flex-row !flex items-center"
          bg="bg-white"
          required
        >
          X{defaultData.child || 0}
        </InputBox>
        <InputBox
          id="markup"
          label="Markup %*"
          register={register}
          type="number"
          placeholder="Enter Markup %"
          className="w-full"
          bg="bg-white"
          required
        />
      </div>

      <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1 text-sm text-gray-700">
        <p>
          <b>Net:</b> ₹{net.toFixed(2)}
        </p>
        <p>
          <b>Gross:</b> ₹{gross.toFixed(2)}
        </p>
      </div>

      <div className="flex justify-end gap-[10px]">
        <Button
          type="button"
          onClick={onClose}
          className="border-1 border-border-color !w-[50%] justify-center"
        >
          Cancel
        </Button>
        <Button
          loading={isSubmitting}
          type="submit"
          className="bg-primary text-white !w-[50%] justify-center"
        >
          Save
        </Button>
      </div>
    </form>
  );
};

export default EditActivityPrice;
