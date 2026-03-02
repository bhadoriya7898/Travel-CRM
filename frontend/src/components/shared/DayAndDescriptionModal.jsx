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
      <div className="w-full max-w-[95%] sm:max-w-[600px] bg-secondery rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto min-w-0">
        <h2 className="text-lg sm:text-xl font-semibold mb-2">Edit Title and Description</h2>
        <form onSubmit={handleSubmit(onFormSubmit)}>
          <div className="w-full flex flex-col gap-4">
            <div className="w-full flex flex-col px-2 sm:px-3 mt-4 rounded-xl bg-secondery">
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

            <div className="w-full flex flex-col px-2 sm:px-3 rounded-xl">
              <Editor control={control} id="description" title="Description" />
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-end gap-3">
              <Button
                onClick={onClose}
                className="bg-transparent border-primary border-1 text-primary w-full sm:w-auto"
                type="button"
              >
                Cancel
              </Button>
              <Button
                loading={isSubmitting}
                type="submit"
                className="bg-primary text-white w-full sm:w-auto"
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
