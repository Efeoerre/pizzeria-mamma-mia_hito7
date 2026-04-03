import { createContext, useState, useContext } from 'react';

// Crear el contexto
const CartContext = createContext();

// Hook personalizado para usar el contexto
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

// Provider del contexto
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Agregar pizza al carrito
  const addToCart = (pizza) => {
    setCart(prevCart => {
      // Verificar si la pizza ya existe en el carrito
      const existingPizza = prevCart.find(item => item.id === pizza.id);
      
      if (existingPizza) {
        // Si existe, aumentar la cantidad
        return prevCart.map(item =>
          item.id === pizza.id
            ? { ...item, count: item.count + 1 }
            : item
        );
      } else {
        // Si no existe, agregarla con count = 1
        return [...prevCart, { ...pizza, count: 1 }];
      }
    });
  };

  // Aumentar cantidad de una pizza
  const increaseQuantity = (id) => {
    setCart(prevCart =>
      prevCart.map(pizza =>
        pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
      )
    );
  };

  // Disminuir cantidad de una pizza
  const decreaseQuantity = (id) => {
    setCart(prevCart =>
      prevCart
        .map(pizza =>
          pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
        )
        .filter(pizza => pizza.count > 0)
    );
  };

  // Eliminar pizza del carrito
  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(pizza => pizza.id !== id));
  };

  // Calcular total del carrito
  const calculateTotal = () => {
    return cart.reduce((total, pizza) => total + (pizza.price * pizza.count), 0);
  };

  // Obtener cantidad total de items en el carrito
  const getTotalItems = () => {
    return cart.reduce((total, pizza) => total + pizza.count, 0);
  };

  const value = {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    calculateTotal,
    getTotalItems
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
