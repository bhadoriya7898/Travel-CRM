const TableLayout = ({ columns, children, className = "", variant = "classic" }) => {
  // Enforce consistent col structure
  if (variant === "modern") {
    return (
      <div
        className={`w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}
      >
        <div className="overflow-x-auto w-full">
          <table className="global-table">
            <thead className="bg-primary/5 border-b border-gray-200 h-12">
              <tr>
                {columns.map((col) => {
                  const isNumeric = col.align === 'right' || col.isNumeric;
                  return (
                    <th
                      key={col.key}
                      className={`text-text-secondary font-semibold font-outfit text-sm uppercase tracking-wider ${isNumeric ? 'text-right' : 'text-left'}`}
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
      className={`overflow-x-auto w-full p-[17px] gap-[25px] rounded-[17px] bg-primary/5 ${className}`}
    >
      <table className="global-table min-w-[1000px]">
        <thead className="border-b-2 border-border-color border-dashed h-[38px]">
          <tr className="h-[21px]">
            {columns.map((col) => {
              const isNumeric = col.align === 'right' || col.isNumeric;
              return (
                <th
                  key={col.key}
                  className={`text-text-secondary ${isNumeric ? 'text-right' : 'text-left'} text-[17px] font-semibold font-outfit`}
                  style={{ width: col.width || 'auto', minWidth: col.minWidth || 'auto' }}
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
  );
};

export default TableLayout;
