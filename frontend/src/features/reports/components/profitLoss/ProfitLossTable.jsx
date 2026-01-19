import TableLayout from "../../../../layout/TableLayout";

const ProfitLossTable = ({ rows, columns }) => (
  <div>
    <TableLayout columns={columns}>
      {rows?.map((row) => (
        <tr key={row.count} className="h-[30px] rounded-lg">
          {columns.map((col) => (
            <td key={col.key} className="text-sm text-text-primary align-top">
              {row[col.key]}
            </td>
          ))}
        </tr>
      ))}
    </TableLayout>
  </div>
);

export default ProfitLossTable;
