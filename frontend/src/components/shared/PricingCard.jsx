import { useMemo, useState } from "react";

const PricingCard = ({ pricingItem, itineraryId, buildData }) => {
  const [showEdit, setShowEdit] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const items = useMemo(() => {
    // Find actual items from build using itemList IDs
    const allItems = [];
    buildData?.forEach((day) => {
      const dayItems = day[pricingItem.category] || [];
      dayItems.forEach((item) => {
        if (
          pricingItem.itemList.some(
            (id) => id.$oid === item._id?.$oid || id === item._id
          )
        ) {
          allItems.push({ ...item, day: day.day });
        }
      });
    });
    return allItems;
  }, [pricingItem, buildData]);

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setShowEdit(true);
  };

  return (
    <div className="bg-white border rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:justify-between items-start mb-4 gap-2 min-w-0">
        <h3 className="text-xl font-semibold capitalize truncate w-full sm:w-auto">
          {pricingItem.category.replace("_", " ")}
        </h3>
        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs sm:text-sm font-medium shrink-0">
          Total: ₹{(pricingItem.price?.total || 0).toFixed(2)}
        </span>
      </div>


      <div className="space-y-3 max-h-48 sm:max-h-64 overflow-y-auto min-w-0">
        {items.map((item, index) => (
          <div
            key={item._id}
            className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between p-3 bg-gray-50 rounded-lg min-w-0"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm sm:text-base truncate">{item.name}</p>
              <p className="text-xs sm:text-sm text-gray-500 truncate">{item.day}</p>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <p className="text-sm">Net: ₹{item.net?.toFixed(2) || 0}</p>
              <p className="text-sm">Gross: ₹{item.gross?.toFixed(2) || 0}</p>
            </div>
            <Button
              size="sm"
              onClick={() => handleEditItem(item)}
              className="w-full sm:w-auto mt-2 sm:mt-0 justify-center shrink-0"
            >
              Edit
            </Button>
          </div>
        ))}
      </div>

      {showEdit && selectedItem && (
        <DynamicPriceForm
          item={selectedItem}
          category={pricingItem.category}
          itineraryId={itineraryId}
          onClose={() => setShowEdit(false)}
          onSuccess={() => {
            // Refresh pricing data
            window.location.reload(); // or call refresh callback
          }}
        />
      )}
    </div>
  );
};

export default PricingCard;
