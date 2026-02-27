import { useState } from "react";
import { RiEditLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { TablePagination } from "../../../components/majorComponent/Pagination";
import AdminSettingHeader from "../../../components/SettingsComponents/AdminSettingHeader";
import Button from "../../../components/ui/Button";
import usePagination from "../../../hooks/usePagination";
import TableLayout from "../../../layout/TableLayout";
import { EMAIL_TEMPLATES_DATA } from "../../../constants/emailTemplate.constant";

const EmailTemplates = () => {
  const [selectedBranch, setSelectedBranch] = useState(null);
  const navigate = useNavigate();

  const tbColumns = [
    { key: "type", label: "Email Type" },
    { key: "actions", label: "Actions" },
  ];

  const {
    currentPage,
    totalPages,
    currentData,
    goToPage,
    changeItemsPerPage,
    itemsPerPage,
    totalRecords,
  } = usePagination(EMAIL_TEMPLATES_DATA, 10);

  const handleEditClick = (template) => {
    navigate(
      `/setting/admin/email-template/edit?type=${template.slug}&branch=${selectedBranch._id}`
    );
  };

  return (
    <>
      <div className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white min-w-0">
        <AdminSettingHeader
          title="Email Templates"
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          noSearch
        />

        <div>
          <TableLayout columns={tbColumns}>
            {currentData?.map((row) => (
              <tr key={row.id} className="h-[30px] rounded-lg">
                {tbColumns.map((col) => (
                  <td
                    key={col.key}
                    className="text-sm text-text-primary align-top"
                  >
                    {col.key === "type" ? (
                      <span className="font-medium">{row.type}</span>
                    ) : col.key === "actions" ? (
                      <Button
                        onClick={() => handleEditClick(row)}
                        className="bg-white"
                      >
                        <RiEditLine />
                      </Button>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </TableLayout>
        </div>
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalRecords={totalRecords}
        onItemsPerPageChange={changeItemsPerPage}
        itemsPerPage={itemsPerPage}
      />
    </>
  );
};

export default EmailTemplates;
