const PizzaCard = ({ pizza, onCustomize }) => {
  const prices = pizza.pizza_prices || [];
  const lowestPrice =
    prices.length > 0 ? Math.min(...prices.map((p) => parseFloat(p.price))) : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl border border-gray-100">
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        <img
          src={
            pizza.pizza_image || "https://placehold.co/400x300?text=No+Image"
          }
          alt={pizza.pizza_name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/400x300?text=No+Image";
          }}
        />
        {pizza.category && (
          <div className="absolute top-2 right-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600 uppercase tracking-wide">
            {pizza.category.category_name}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-1 text-lg font-bold text-gray-800">
          {pizza.pizza_name}
        </h3>

        <div className="mb-4 flex flex-wrap gap-2 text-sm text-gray-500">
          Sizes: {prices.map((p) => p.size).join(", ")}
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            From ₹{lowestPrice.toFixed(2)}
          </span>
          <button
            onClick={() => onCustomize(pizza)}
            className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700 active:bg-orange-800"
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
