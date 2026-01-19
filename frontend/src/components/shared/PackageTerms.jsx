import { useForm } from "react-hook-form";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import Editor from "../majorComponent/Editor";
import Button from "../ui/Button";

const PackageTerms = ({
  updatePackageTerms,
  setPackageTermsDiv,
  packageTermsDiv,
  packageTerms,
}) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm();
  return (
    <form
      onSubmit={handleSubmit(updatePackageTerms)}
      className="py-[20px] p-[20px] rounded-[20px] w-full"
    >
      <h1
        className="font-outfit font-medium text-[32px] text-text-primary inline-flex gap-[10px] items-center text-center cursor-pointer"
        onClick={() => setPackageTermsDiv(!packageTermsDiv)}
      >
        Package Terms{" "}
        {packageTermsDiv ? <MdKeyboardArrowDown /> : <MdKeyboardArrowRight />}{" "}
      </h1>
      {packageTermsDiv && packageTerms.length > 0 && (
        <div className="flex flex-col gap-[10px] mt-4">
          {packageTerms.map((terms) => (
            <Editor
              key={terms.id}
              title={terms.title}
              id={terms.id}
              value={terms.description}
              control={control}
            />
          ))}
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-fit"
          >
            Update Package Terms
          </Button>
        </div>
      )}
    </form>
  );
};

export default PackageTerms;
