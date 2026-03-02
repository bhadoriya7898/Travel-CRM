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
      className="py-4 px-4 sm:px-6 rounded-2xl w-full min-w-0"
    >
      <h1
        className="font-outfit font-medium text-lg sm:text-xl lg:text-2xl text-text-primary inline-flex gap-2 items-center text-center cursor-pointer min-w-0"
        onClick={() => setPackageTermsDiv(!packageTermsDiv)}
      >
        Package Terms{" "}
        {packageTermsDiv ? <MdKeyboardArrowDown /> : <MdKeyboardArrowRight />}{" "}
      </h1>
      {packageTermsDiv && packageTerms.length > 0 && (
        <div className="flex flex-col gap-4 mt-4 min-w-0">
          {packageTerms.map((terms) => (
            <div key={terms.id} className="w-full min-w-0">
              <Editor
                title={terms.title}
                id={terms.id}
                value={terms.description}
                control={control}
              />
            </div>
          ))}
          <Button
            loading={isSubmitting}
            type="submit"
            className="bg-primary text-white w-full sm:w-auto mt-2"
          >
            Update Package Terms
          </Button>
        </div>
      )}
    </form>
  );
};

export default PackageTerms;
