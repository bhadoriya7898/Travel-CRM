import TableLayout from "../../../../layout/TableLayout";

const ToursTable = ({ rows, columns }) => (
  <div>
    {console.log(rows)}
    <TableLayout columns={columns}>
      {rows?.map((row, index) => (
        <tr key={`${row.queryId}-${index}`} className="h-[30px] rounded-lg">
          {columns.map((col) => (
            <td key={col.key} className="text-sm text-text-primary align-top">
              {col.key === "client" ? (
                <span>{row.client}</span>
              ) : col.key === "package" ? (
                <span>{row.package?.itineraryName}</span>
              ) : (
                row[col.key]
              )}
            </td>
          ))}
        </tr>
      ))}
    </TableLayout>
  </div>
);

export default ToursTable;
