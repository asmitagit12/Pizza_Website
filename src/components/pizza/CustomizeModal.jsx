import { useState } from "react";
import { X, Check, ChevronDown } from "lucide-react";

const CustomizeModal = ({ pizza, ingredients, onClose, onConfirm }) => {
  const [size, setSize] = useState(pizza.pizza_prices?.[0]?.size || "");
  const [selectedCrust, setSelectedCrust] = useState(null);
  const [selectedBase, setSelectedBase] = useState(null);
  const [selectedToppings, setSelectedToppings] = useState([]);

  const crustList = ingredients?.crust || [];
  const baseList = ingredients?.specialbases || [];
  const toppingsOne = ingredients?.toppings?.countAsOne || [];
  const toppingsTwo = ingredients?.toppings?.countAsTwo || [];

  const calculateTotal = () => {
    let total = 0;

    const sizeObj = pizza.pizza_prices?.find((p) => p.size === size);
    if (sizeObj) total += parseFloat(sizeObj.price);

    if (selectedCrust) total += parseFloat(selectedCrust.price);
    if (selectedBase) total += parseFloat(selectedBase.price);

    selectedToppings.forEach((tName) => {
      let t = toppingsOne.find((item) => item.toppingsName === tName);
      if (!t) t = toppingsTwo.find((item) => item.toppingsName === tName);

      if (t) {
        const price = parseFloat(t.price);
        const count = t.countAs ? parseInt(t.countAs) : 1;
        total += price * count;
      }
    });

    return total.toFixed(2);
  };

  const handleToppingToggle = (name) => {
    setSelectedToppings((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const handleConfirm = () => {
    const config = {
      pizza: pizza.pizza_name,
      size: size,
      crust: selectedCrust?.crustName || "Standard",
      specialBase: selectedBase?.specialbaseName || "Standard",
      toppings: selectedToppings,
      totalPrice: parseFloat(calculateTotal()),
    };
    onConfirm(config);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="flex h-full max-h-[90vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b px-6 py-4 bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Customize Your Pizza
            </h2>
            <p className="text-sm text-gray-500">{pizza.pizza_name}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-200 text-gray-500"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section>
            <h3 className="mb-3 font-semibold text-gray-900">Select Size</h3>
            <div className="flex flex-wrap gap-3">
              {pizza.pizza_prices?.map((p) => (
                <label
                  key={p.size}
                  className={`flex cursor-pointer items-center justify-center rounded-lg border px-4 py-2 transition-all ${
                    size === p.size
                      ? "border-orange-500 bg-orange-50 text-orange-700 font-bold shadow-sm"
                      : "border-gray-200 hover:border-orange-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="size"
                    value={p.size}
                    checked={size === p.size}
                    onChange={(e) => setSize(e.target.value)}
                    className="hidden"
                  />
                  <span>
                    {p.size}{" "}
                    <span className="text-xs ml-1 opacity-70">
                      (₹{p.price})
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section>
              <h3 className="mb-2 font-semibold text-gray-900">Select Crust</h3>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2 pr-8 text-gray-700 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  onChange={(e) => setSelectedCrust(JSON.parse(e.target.value))}
                >
                  <option value="null">Standard Crust</option>
                  {crustList.map((c) => (
                    <option key={c.crustCode} value={JSON.stringify(c)}>
                      {c.crustName} (+₹{c.price})
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </section>
            <section>
              <h3 className="mb-2 font-semibold text-gray-900">Special Base</h3>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-2 pr-8 text-gray-700 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  onChange={(e) => setSelectedBase(JSON.parse(e.target.value))}
                >
                  <option value="null">Standard Base</option>
                  {baseList.map((b) => (
                    <option key={b.specialbaseCode} value={JSON.stringify(b)}>
                      {b.specialbaseName} (+₹{b.price})
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </section>
          </div>
          <section>
            <h3 className="mb-3 font-semibold text-gray-900 border-b pb-1">
              Toppings (Count as One)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {toppingsOne.map((t) => (
                <label
                  key={t.toppingsName}
                  className="flex items-center space-x-2 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={selectedToppings.includes(t.toppingsName)}
                    onChange={() => handleToppingToggle(t.toppingsName)}
                    className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">
                    {t.toppingsName} (+₹{t.price})
                  </span>
                </label>
              ))}
              {toppingsOne.length === 0 && (
                <span className="text-gray-400 text-sm">
                  No toppings loaded
                </span>
              )}
            </div>

            <h3 className="mb-3 mt-6 font-semibold text-gray-900 border-b pb-1">
              Premium Toppings (Count as Two)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {toppingsTwo.map((t) => (
                <label
                  key={t.toppingsName}
                  className="flex items-center space-x-2 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={selectedToppings.includes(t.toppingsName)}
                    onChange={() => handleToppingToggle(t.toppingsName)}
                    className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">
                    {t.toppingsName} (+₹
                    {(parseFloat(t.price) * parseInt(t.countAs)).toFixed(2)})
                  </span>
                </label>
              ))}
              {toppingsTwo.length === 0 && (
                <span className="text-gray-400 text-sm">
                  No premium toppings loaded
                </span>
              )}
            </div>
          </section>
        </div>
        <div className="border-t bg-gray-50 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="text-2xl font-bold text-orange-600">
              ₹{calculateTotal()}
            </p>
          </div>
          <button
            onClick={handleConfirm}
            className="w-full md:w-auto flex items-center justify-center gap-2 rounded-lg bg-green-600 px-8 py-3 font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-green-700"
          >
            Confirm Selection <Check size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomizeModal;
