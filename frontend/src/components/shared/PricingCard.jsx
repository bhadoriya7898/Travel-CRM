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
    <div className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold capitalize">
          {pricingItem.category.replace("_", " ")}
        </h3>
        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
          Total: ₹{(pricingItem.price?.total || 0).toFixed(2)}
        </span>
      </div>

      <div className="space-y-3 max-h-64 overflow-auto">
        {items.map((item, index) => (
          <div
            key={item._id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-gray-500">{item.day}</p>
            </div>
            <div className="text-right">
              <p>Net: ₹{item.net?.toFixed(2) || 0}</p>
              <p>Gross: ₹{item.gross?.toFixed(2) || 0}</p>
            </div>
            <Button
              size="sm"
              onClick={() => handleEditItem(item)}
              className="ml-3"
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
