const TableLayout = ({ columns, children, className = "", variant = "classic" }) => {
  // Enforce consistent col structure
  if (variant === "modern") {
    return (
      <div
        className={`w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}
      >
        <div className="w-full overflow-x-auto">
          <table className="global-table min-w-[750px] w-full">
            <thead className="bg-primary/5 border-b border-gray-200 h-12">
              <tr>
                {columns.map((col) => {
                  const isNumeric = col.align === 'right' || col.isNumeric;
                  return (
                    <th
                      key={col.key}
                      className={`text-text-secondary font-semibold font-outfit text-sm uppercase tracking-wider whitespace-nowrap ${isNumeric ? 'text-right' : 'text-left'}`}
                      style={{ width: col.width || 'auto', minWidth: col.minWidth || 'auto' }}
                    >
                      {col.label}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {children}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full min-w-0 bg-primary/5 rounded-[17px] p-[17px] ${className}`}
    >
      <div className="w-full overflow-x-auto">
        <table className="global-table min-w-[750px] w-full">
          <thead className="border-b-2 border-border-color border-dashed">
            <tr>
              {columns.map((col) => {
                const isNumeric = col.align === "right" || col.isNumeric;
                return (
                  <th
                    key={col.key}
                    className={`text-text-secondary ${isNumeric ? "text-right" : "text-left"} text-[17px] font-semibold font-outfit whitespace-nowrap`}
                  >
                    {col.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200/50">
            {children}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableLayout;
