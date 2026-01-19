import Button from "../ui/Button";
import { FaFilter } from "react-icons/fa";

const QueriesHeader = ({
  onToggleFilter,
  onAddQuery,
  filterFormOpen,
  children,
}) => {
  return (
    <div className="flex flex-row justify-between w-full flex-wrap gap-[20px]">
      <h1 className="text-text-primary font-medium font-outfit text-[32px]">
        Queries
      </h1>

      <span className="flex flex-row gap-[20px] flex-wrap">
        {/* <Button
          className="bg-white border border-border-color"
          onClick={onToggleFilter}
        >
          <FaFilter /> {filterFormOpen ? "Close" : "Filter"}
        </Button> */}

        {children}

        <Button onClick={onAddQuery} className="bg-primary text-white">
          Add Queries
        </Button>
      </span>
    </div>
  );
};

export default QueriesHeader;
