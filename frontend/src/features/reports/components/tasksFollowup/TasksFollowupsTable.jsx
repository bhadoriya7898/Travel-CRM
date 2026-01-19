import TableLayout from "../../../../layout/TableLayout";

const TasksFollowupsTable = ({ rows, columns }) => (
  <div>
    <TableLayout columns={columns}>
      {rows?.map((row, index) => (
        <tr
          key={`${row.queryId}-${index}`}
          className="h-[30px] rounded-lg hover:bg-gray-50 transition-colors"
        >
          {columns.map((col) => (
            <td
              key={`${col.key}-${index}`}
              className="text-sm text-text-primary align-top p-2"
            >
              {row[col.key]}
            </td>
          ))}
        </tr>
      ))}

      {(!rows || rows.length === 0) && (
        <tr>
          <td
            colSpan={columns.length}
            className="text-center p-5 text-gray-500"
          >
            No records found for the selected branch/date.
          </td>
        </tr>
      )}
    </TableLayout>
  </div>
);

export default TasksFollowupsTable;
