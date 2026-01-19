import { useEffect, useState } from "react";
import Button from "../../ui/Button";
import { CiSearch } from "react-icons/ci";
import TableLayout from "../../../layout/TableLayout";
import { RiEditLine } from "react-icons/ri";
import axiosInstance from "../../../utils/axiosInstance";
import formatDate from "../../../utils/formateDate";
import BranchSelector from "../../ui/BranchSelector";
import { TablePagination } from "../../majorComponent/Pagination";
import usePagination from "../../../hooks/usePagination";
import { useForm } from "react-hook-form";
import InputBox from "../../ui/InputBox";
import ModalContainer from "../../ui/ModalContainer";
import { toast } from "react-toastify";
import AdminSettingHeader from "../AdminSettingHeader";
import ActiveToggleButton from "../../ui/ActiveToggleButton";

const Tax = () => {
  const [addTax, setAddTax] = useState(false);
  const [editTax, setEditTax] = useState(false);
  const [selectedTax, setSelectedTax] = useState({});
  const [taxDetails, setTaxDetails] = useState([]);

  const [selectedBranch, setSelectedBranch] = useState(null);
  const [filteredTaxes, setFilteredTaxes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchTaxDetails = async () => {
    try {
      const res = await axiosInstance.get("admin-settings/tax/get");
      setTaxDetails(res.data.taxes || []);

      if (!selectedBranch && res?.data?.taxes?.length > 0) {
        setSelectedBranch(res.data.taxes[0]?.branch);
      }
    } catch (error) {
      console.error("Error fetching taxes:", error);
    }
  };

  useEffect(() => {
    fetchTaxDetails();
  }, []);

  useEffect(() => {
    const filterByBranch = () => {
      let filtered = taxDetails;

      if (selectedBranch?._id) {
        filtered = filtered.filter(
          ({ branch }) => branch?.toString() === selectedBranch._id?.toString()
        );
      }

      if (searchQuery.trim()) {
        const lower = searchQuery.toLowerCase();
        filtered = filtered.filter((item) =>
          item.name?.toLowerCase().includes(lower)
        );
      }

      setFilteredTaxes(filtered);
    };
    filterByBranch();
  }, [selectedBranch, taxDetails, searchQuery]);

  const tbColumns = [
    { key: "name", label: "Tax Name" },
    { key: "percentage", label: "Percentage (%)" },
    { key: "createdAt", label: "Created Date" },
    { key: "status", label: "Status" },
    { key: "Edit", label: "Edit" },
  ];

  const { currentPage, totalPages, currentData, goToPage } = usePagination(
    filteredTaxes,
    10
  );

  return (
    <>
      <div className="flex w-full flex-col gap-[35px] rounded-[20px] border border-border-color p-[10px] bg-white">
        <AdminSettingHeader
          title="Tax"
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          onAddClick={() => setAddTax(true)}
        />
        <TableLayout columns={tbColumns}>
          {currentData?.map((row) => (
            <tr key={row._id} className="h-[30px] rounded-lg">
              {tbColumns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top p-2"
                >
                  {col.key === "percentage" ? (
                    <span className="font-semibold">{row.percentage}%</span>
                  ) : col.key === "createdAt" ? (
                    <span>{formatDate(row.createdAt)}</span>
                  ) : col.key === "status" ? (
                    <span
                      className={`capitalize ${
                        row[col.key] === "active"
                          ? "bg-primary"
                          : "bg-text-primary"
                      } text-white p-3 font-semibold rounded-xl`}
                    >
                      {row[col.key]}
                    </span>
                  ) : col.key === "Edit" ? (
                    <Button
                      className="bg-white hover:bg-gray-100 p-1 rounded"
                      onClick={() => {
                        setSelectedTax(row);
                        setEditTax(true);
                      }}
                    >
                      <RiEditLine size={18} />
                    </Button>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
          {currentData.length === 0 && (
            <tr>
              <td
                colSpan={tbColumns.length}
                className="text-center p-4 text-gray-500"
              >
                No taxes found.
              </td>
            </tr>
          )}
        </TableLayout>
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={filteredTaxes?.length}
      />

      {addTax && (
        <AddTax
          fetchTaxDetails={fetchTaxDetails}
          onChange={() => setAddTax(false)}
          branch={selectedBranch?._id}
        />
      )}

      {editTax && (
        <EditTax
          fetchTaxDetails={fetchTaxDetails}
          onChange={() => setEditTax(false)}
          branch={selectedBranch?._id}
          data={selectedTax}
        />
      )}
    </>
  );
};

export default Tax;

const AddTax = ({ onChange, fetchTaxDetails, branch }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const payload = { ...data, branch };
      const res = await axiosInstance.post(
        "admin-settings/tax/create",
        payload
      );
      toast.success(res.data.message);
      fetchTaxDetails();
      onChange();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create tax");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[400px] bg-white rounded-[20px] p-[20px] flex flex-col gap-[20px]"
      >
        <div className="flex justify-between items-center">
          <h1 className="font-outfit font-bold text-[24px]">Add Tax</h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <InputBox
          label="Tax Name"
          id="name"
          placeholder="e.g. GST, VAT"
          register={register}
          registerOptions={{ required: "Tax Name is required" }}
          errorMessage={errors.name?.message}
          className="w-full"
        />

        <InputBox
          label="Percentage (%)"
          id="percentage"
          type="number"
          placeholder="e.g. 18"
          register={register}
          registerOptions={{
            required: "Percentage is required",
            valueAsNumber: true,
            min: { value: 0, message: "Cannot be negative" },
            max: { value: 100, message: "Cannot exceed 100%" },
          }}
          errorMessage={errors.percentage?.message}
          className="w-full"
        />

        <ActiveToggleButton id={"status"} control={control} label="Status" />

        <Button
          loading={isSubmitting}
          type="submit"
          className="bg-primary text-white justify-center mt-4"
        >
          Save Tax
        </Button>
      </form>
    </ModalContainer>
  );
};

const EditTax = ({ onChange, fetchTaxDetails, branch, data }) => {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = useForm();

  useEffect(() => {
    if (data) {
      setValue("name", data.name);
      setValue("percentage", data.percentage);
      setValue("status", data.status);
    }
  }, [data, setValue]);

  const onFormSubmit = async (formData) => {
    try {
      const payload = { ...formData, branch };
      console.log(payload);
      const res = await axiosInstance.put(
        `admin-settings/tax/update/${data._id}`,
        payload
      );
      toast.success(res.data.message);
      fetchTaxDetails();
      onChange();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update tax");
    }
  };

  return (
    <ModalContainer>
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="w-[400px] bg-white rounded-[20px] p-[20px] flex flex-col gap-[20px]"
      >
        <div className="flex justify-between items-center">
          <h1 className="font-outfit font-bold text-[24px]">Edit Tax</h1>
          <Button onClick={onChange}>X</Button>
        </div>

        <InputBox
          label="Tax Name"
          id="name"
          placeholder="e.g. GST"
          register={register}
          registerOptions={{ required: "Tax Name is required" }}
          errorMessage={errors.name?.message}
          className="w-full"
        />

        <InputBox
          label="Percentage (%)"
          id="percentage"
          type="number"
          placeholder="e.g. 18"
          register={register}
          registerOptions={{
            required: "Percentage is required",
            valueAsNumber: true,
            min: 0,
            max: 100,
          }}
          errorMessage={errors.percentage?.message}
          className="w-full"
        />
        <ActiveToggleButton id={"status"} control={control} label="Status" />
        <Button
          loading={isSubmitting}
          type="submit"
          className="bg-primary text-white justify-center mt-4"
        >
          Update Tax
        </Button>
      </form>
    </ModalContainer>
  );
};
