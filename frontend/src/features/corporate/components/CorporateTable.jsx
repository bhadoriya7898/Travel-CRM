import { FaRegEye } from "react-icons/fa";
import { RiEditLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";
import TableLayout from "../../../layout/TableLayout";

const tbColumns = [
  { key: "companyName", label: "Company Name" },
  { key: "gst", label: "GST" },
  { key: "name", label: "Name" },
  { key: "mobile", label: "Mobile" },
  { key: "email", label: "Email" },
  { key: "city", label: "City" },
  { key: "addBy", label: "By" },
  { key: "View", label: "View" },
  // { key: "Edit", label: "Edit" },
];

const CorporateTable = ({ rows }) => {
  const navigate = useNavigate();

  return (
    <TableLayout columns={tbColumns}>
      {rows?.map((row) => (
        <tr key={row._id} className="h-[30px]  rounded-lg ">
          {tbColumns.map((col) => (
            <td key={col.key} className="text-sm text-text-primary align-top">
              {col.key === "status" ? (
                <Button
                  className={`!py-[5px]  ${
                    row.status === "active"
                      ? "bg-primary text-white"
                      : "bg-primary/50 text-white"
                  }`}
                >
                  {row.status}
                </Button>
              ) : col.key === "name" ? (
                <span>{`${row.firstName} ${row.lastName}`}</span>
              ) : col.key === "addBy" ? (
                <span>{`${row?.user?.firstName} ${row?.user?.lastName}`}</span>
              ) : col.key === "View" ? (
                <Button
                  className="bg-white"
                  onClick={() => navigate(`/corporate/${row?._id}`)}
                >
                  <FaRegEye />
                </Button>
              ) : col.key === "Edit" ? (
                <Button className="bg-white">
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
  );
};

export default CorporateTable;
