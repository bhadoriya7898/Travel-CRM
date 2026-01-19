import Button from "../../../components/ui/Button";
import TableLayout from "../../../layout/TableLayout";
import formatDate from "../../../utils/formateDate";

const PaymentCollectionTable = ({ rows, columns }) => (
  <div className="flex flex-1 max-w-full sm:max-w-auto sm:min-w-[380px] min-h-[496px] flex-col gap-[15px] p-[10px] border-1 border-border-color rounded-[20px] bg-white">
    <h1 className="font-outfit text-[32px] font-medium text-text-primary">
      Payment Collection
    </h1>
    <div className="h-full">
      <TableLayout className="h-full" columns={columns}>
        {rows?.length > 0 ? (
          rows.map((row, index) => (
            <tr
              key={`${row.id || row._id || index}`}
              className="h-[30px]  rounded-lg "
            >
              {columns?.map((col) => (
                <td
                  key={col.key}
                  className="text-sm text-text-primary align-top"
                >
                  {col.key === "status" ? (
                    <Button
                      className={`!py-[5px] capitalize text-white !cursor-default ${
                        row?.status === "paid"
                          ? "bg-primary "
                          : row?.status === "scheduled"
                          ? "bg-yellow-500"
                          : "bg-red-400/50"
                      }`}
                    >
                      {row.status || "Pending"}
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

export default PaymentCollectionTable;
