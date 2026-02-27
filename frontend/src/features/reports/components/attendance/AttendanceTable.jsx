import TableLayout from "../../../../layout/TableLayout";
import { formatWorkingHours } from "../../../../utils/formateDate";

const AttendanceTable = ({ rows, columns }) => (
  <div className="flex flex-col gap-[40px] min-w-0">
    <div className="flex flex-col gap-[20px] min-w-0">
      <TableLayout columns={columns}>
        {rows?.map((row, index) => (
          <tr key={row.id || index} className="h-[30px] rounded-lg">
            {columns.map((col) => (
              <td key={col.key} className="text-sm text-text-primary align-top">
                {col.key === "name" ? (
                  <span>{row.name}</span>
                ) : col.key === "firstLoginTime" ? (
                  <span>
                    {row.firstLoginTime
                      ? new Date(row.firstLoginTime).toLocaleTimeString()
                      : "-"}
                  </span>
                ) : col.key === "sr" ? (
                  <span>{index + 1}</span>
                ) : col.key === "workingHours" ? (
                  <span>{formatWorkingHours(row.workingHours)}</span>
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
);

export default AttendanceTable;
