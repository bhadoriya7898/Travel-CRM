import Button from "../../../components/ui/Button";
import TableLayout from "../../../layout/TableLayout";
import formatDate from "../../../utils/formateDate";

const columns = [
  { key: "name", label: "Name" },
  { key: "assigned", label: "Assigned" },
  { key: "confirmed", label: "Confirmed" },
];

const SalesRepsTable = ({ rows }) => (
  <div className="flex flex-1 max-w-full sm:max-w-auto sm:min-w-[380px]  flex-col gap-[15px] p-[10px] border-1 border-border-color rounded-[20px]  bg-white">
    <h1 className="font-outfit text-[32px] font-medium text-text-primary">
      Sales Reps
    </h1>
    <div className="h-full">
      <TableLayout className="h-full" columns={columns}>
        {rows?.length > 0 ? (
          rows.map((row, index) => (
            <tr
              key={`${row.id || row._id || index}`}
              className="h-[30px]  rounded-lg "
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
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
                  ) : col.key === "Date" ? (
                    <span>{formatDate(row.createdAt)}</span>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={columns.length}
              className="text-center text-text-secondary font-medium "
            >
              No records found
            </td>
          </tr>
        )}
      </TableLayout>
    </div>
    <div></div>
  </div>
);

export default SalesRepsTable;
