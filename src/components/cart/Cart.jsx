import { useState } from 'react';
import { pizzaCart } from '../../pizzas';
import { formatNumber } from '../utils/formatNumber';

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increaseQuantity = (id) => {
    setCart(cart.map(pizza =>
      pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
    ));
  };

  const decreaseQuantity = (id) => {
    setCart(cart.map(pizza =>
      pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
    ).filter(pizza => pizza.count > 0));
  };

  const calculateTotal = () => {
    return cart.reduce((total, pizza) => total + (pizza.price * pizza.count), 0);
  };

  return (
    <div className="container my-5">
      <div className="card">
        <div className="card-body">
          <h3 className="card-title mb-4">Detalles del pedido:</h3>
          
          {cart.map((pizza) => (
            <div key={pizza.id} className="d-flex align-items-center justify-content-between border-bottom py-3">
              <div className="d-flex align-items-center">
                <img 
                  src={pizza.img} 
                  alt={pizza.name} 
                  style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                  className="rounded me-3"
                />
                <h5 className="mb-0">{pizza.name}</h5>
              </div>
              
              <div className="d-flex align-items-center gap-3">
                <h6 className="mb-0">${formatNumber(pizza.price)}</h6>
                
                <div className="d-flex align-items-center gap-2">
                  <button 
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => decreaseQuantity(pizza.id)}
                  >
                    -
                  </button>
                  <span className="fw-bold">{pizza.count}</span>
                  <button 
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => increaseQuantity(pizza.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-4">
            <h4 className="text-end">Total: ${formatNumber(calculateTotal())}</h4>
            <div className="d-grid mt-3">
              <button className="btn btn-dark btn-lg">Pagar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
