import { createContext, useState, useEffect, useContext } from 'react';

// Crear el contexto
const PizzaContext = createContext();

// Hook personalizado para usar el contexto
export const usePizza = () => {
  const context = useContext(PizzaContext);
  if (!context) {
    throw new Error('usePizza debe ser usado dentro de un PizzaProvider');
  }
  return context;
};

// Provider del contexto
export const PizzaProvider = ({ children }) => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar todas las pizzas
  useEffect(() => {
    fetch('http://localhost:5001/api/pizzas')
      .then(response => response.json())
      .then(data => {
        setPizzas(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al cargar las pizzas:', error);
        setError('Error al cargar las pizzas');
        setLoading(false);
      });
  }, []);

  // Obtener una pizza por ID
  const getPizzaById = (id) => {
    return pizzas.find(pizza => pizza.id === id);
  };

  const value = {
    pizzas,
    loading,
    error,
    getPizzaById
  };

  return <PizzaContext.Provider value={value}>{children}</PizzaContext.Provider>;
};

export default PizzaContext;
