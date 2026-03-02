export const TableRow = ({ columns, row }) => {
    return (
        <tr className="h-[44px]">
            {columns.map((col) => {
                const isNumeric = col.align === "right" || col.isNumeric;

                return (
                    <td
                        key={col.key}
                        style={{
                            width: col.width || "auto",
                            minWidth: col.minWidth || "auto"
                        }}
                        className={`
              px-4 py-2
              text-sm
              whitespace-nowrap
              truncate
              ${isNumeric ? "text-right" : "text-left"}
              text-text-primary
            `}
                    >
                        {row[col.key] ?? "N/A"}
                    </td>
                );
            })}
        </tr>
    );
};