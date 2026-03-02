import React from "react";

const DataTable = ({
    columns = [],
    data = [],
    className = "",
    stickyHeader = true,
}) => {
    return (
        <div className={`w-full min-w-0 ${className}`}>
            <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse whitespace-nowrap">

                    {/* HEADER */}
                    <thead
                        className={`bg-gray-50 border-b ${stickyHeader ? "sticky top-0 z-10" : ""
                            }`}
                    >
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    style={{ minWidth: col.minWidth || 120 }}
                                    className={`px-4 py-3 text-sm font-semibold text-gray-600 ${col.align === "right" ? "text-right" : "text-left"
                                        }`}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* BODY */}
                    <tbody className="divide-y divide-gray-200">
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-4 py-6 text-center text-gray-400"
                                >
                                    No Data Found
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rowIndex) => (
                                <tr key={row.id || rowIndex}>
                                    {columns.map((col) => (
                                        <td
                                            key={col.key}
                                            style={{ minWidth: col.minWidth || 120 }}
                                            className={`px-4 py-2 text-sm truncate ${col.align === "right" ? "text-right" : "text-left"
                                                }`}
                                        >
                                            {col.render
                                                ? col.render(row)
                                                : row[col.key] ?? "N/A"}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default DataTable;