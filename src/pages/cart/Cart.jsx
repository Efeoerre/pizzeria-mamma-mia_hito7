import { useCart } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import { formatNumber } from '../../components/utils/formatNumber';

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, calculateTotal } = useCart();
  const { token } = useUser();

  return (
    <div className="container my-5">
      <div className="card">
        <div className="card-body">
          <h3 className="card-title mb-4">Detalles del pedido:</h3>
          
          {/* Validar que el array exista antes de iterarlo */}
          {cart && cart.length > 0 ? (
            cart.map((pizza) => (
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
            ))
          ) : (
            <p className="text-center text-muted">El carrito está vacío</p>
          )}

          {cart && cart.length > 0 && (
            <div className="mt-4">
              <h4 className="text-end">Total: ${formatNumber(calculateTotal())}</h4>
              <div className="d-grid mt-3">
                <button 
                  className="btn btn-dark btn-lg"
                  disabled={!token}
                >
                  Pagar
                </button>
                {!token && (
                  <small className="text-muted text-center mt-2">
                    Debes iniciar sesión para pagar
                  </small>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
