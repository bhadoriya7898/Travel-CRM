import { useForm } from "react-hook-form";
import Button from "../ui/Button";
import FileDropper from "../ui/FilesDropper";
import ModalContainer from "../ui/ModalContainer";

const ImageUploader = ({ onClose, onSubmit }) => {
  const { register, setValue, handleSubmit } = useForm();

  return (
    <ModalContainer>
      <div className="flex flex-col bg-white rounded-[20px] p-[20px] gap-[20px]">
        <span className="flex flex-row justify-between items-center">
          <h1>Update Image</h1>
          <Button onClick={onClose}>X</Button>
        </span>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FileDropper
            id="image"
            label=""
            register={register}
            setValue={setValue}
            name="image"
            multiple={false}
          />
          <Button
            className="bg-primary text-white items-center mt-[10px]"
            type="submit"
          >
            Upload
          </Button>
        </form>
      </div>
    </ModalContainer>
  );
};

export default ImageUploader;
