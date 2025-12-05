import { useState, useEffect } from 'react';
import { API_URLS } from '../utils/constants';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import PizzaCard from '../components/pizza/PizzaCard';
import CustomizeModal from '../components/pizza/CustomizeModal';

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [ingredients, setIngredients] = useState(null);

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isIngredientsLoading, setIsIngredientsLoading] = useState(false);

  const [selectedPizza, setSelectedPizza] = useState(null);

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const response = await fetch(API_URLS.PIZZAS);
        const data = await response.json();
        setPizzas(Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []));
      } catch (error) {
        console.error("Failed to fetch Pizzas:", error);
      } finally {
        setIsPageLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  const handleCustomizeClick = async (pizza) => {
   
    if (ingredients) {
      setSelectedPizza(pizza);
      return;
    }

    setIsIngredientsLoading(true);
    try {
      const response = await fetch(API_URLS.INGREDIENTS);
      const rawData = await response.json();
      const cleanData = rawData.data ? rawData.data : rawData;
      setIngredients(cleanData);
      setSelectedPizza(pizza);
    } catch (error) {
      console.error("Failed to fetch Ingredients:", error);
      alert("Could not load customization options. Please try again.");
    } finally {
      setIsIngredientsLoading(false);
    }
  };

  const handleConfirmSelection = (config) => {
    console.log("Final Pizza Configuration:", JSON.stringify(config, null, 2));
    alert(`Added ${config.pizza} to order! Check console for JSON.`);
    setSelectedPizza(null);
  };

  if (isPageLoading || isIngredientsLoading) return <LoadingSpinner />;

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Choose your Pizza</h2>
        <p className="text-gray-500">Select a base pizza to start customizing</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pizzas.map((pizza) => (
          <PizzaCard
            key={pizza.id || pizza.code || Math.random()}
            pizza={pizza}
            onCustomize={handleCustomizeClick}
          />
        ))}
      </div>

      {selectedPizza && ingredients && (
        <CustomizeModal
          pizza={selectedPizza}
          ingredients={ingredients}
          onClose={() => setSelectedPizza(null)}
          onConfirm={handleConfirmSelection}
        />
      )}
    </main>
  );
};

export default Home;