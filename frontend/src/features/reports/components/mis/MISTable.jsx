import TableLayout from "../../../../layout/TableLayout";

const MISTable = ({ rows, columns }) => (
  <div>
    <TableLayout columns={columns}>
      {rows?.map((row, idx) => (
        <tr key={row.id || idx} className="h-[30px] rounded-lg">
          {columns.map((col) => (
            <td key={col.key} className="text-sm text-text-primary align-top">
              {col.key === "name" ? (
                <span>{`${row.firstName} ${row.lastName}`}</span>
              ) : col.key === "sr" ? (
                <span>{idx + 1}</span>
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

export default MISTable;
