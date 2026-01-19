import TableLayout from "../../../../layout/TableLayout";
import formatDate from "../../../../utils/formateDate";

const CollectionTable = ({ rows, columns }) => (
  <div>
    {console.log(rows)}
    <TableLayout columns={columns}>
      {rows?.map((row, idx) => (
        <tr key={`${row.queryId}-${idx}`} className="h-[30px] rounded-lg">
          {columns.map((col) => (
            <td key={col.key} className="text-sm text-text-primary align-top">
              {col.key === "paymentDate" ? (
                <span>{formatDate(row.paymentDate)}</span>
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

export default CollectionTable;
