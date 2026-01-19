import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Editor from "../majorComponent/Editor";
import Button from "../ui/Button";
import InputBox from "../ui/InputBox";
import ModalContainer from "../ui/ModalContainer";

const DayAndDescriptionModal = ({
  isOpen,
  onClose,
  onSave,
  dayTitle = "",
  dayDescription = "",
}) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: dayTitle,
      description: dayDescription,
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: dayTitle,
        description: dayDescription,
      });
    }
  }, [isOpen, dayTitle, dayDescription, reset]);

  const onFormSubmit = async (data) => {
    await onSave(data);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <ModalContainer>
      <div className="bg-secondery rounded-2xl p-5">
        <h2 className="text-xl font-semibold">Edit Title and Description</h2>
        <form onSubmit={handleSubmit(onFormSubmit)}>
          <div className="w-full flex flex-col gap-5">
            <div className="w-full flex flex-col px-[10px] mt-5 rounded-[20px] bg-secondery">
              <InputBox
                id="title"
                label="Title"
                register={register}
                type="text"
                className="!w-full"
                bg="!bg-secondery"
                registerOptions={{ required: "Title is required" }}
                errorMessage={errors?.title?.message}
              />
            </div>

            <div className="w-full flex flex-col  px-[10px] pb-[40px] rounded-[20px]">
              <Editor control={control} id="description" title="Description" />
            </div>

            <div className="flex justify-end gap-[20px] flex-wrap md:flex-nowrap">
              <Button
                onClick={onClose}
                className="bg-transparent border-primary border-1 text-primary !w-fit"
                type="button"
              >
                Cancel
              </Button>
              <Button
                loading={isSubmitting}
                type="submit"
                className="bg-primary text-white !w-fit"
              >
                Save
              </Button>
            </div>
          </div>
        </form>
      </div>
    </ModalContainer>
  );
};

export default DayAndDescriptionModal;
