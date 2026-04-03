import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatNumber } from '../utils/formatNumber';

const CardPizza = ({ pizza }) => {
  const { addToCart } = useCart();
  const { id, name, price, ingredients, img } = pizza;

  const handleAddToCart = () => {
    addToCart(pizza);
  };

  return (
    <div className="card h-100">
      <img src={img} className="card-img-top" alt={`Pizza ${name}`} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center">Pizza {name}</h5>
        <hr />
        <p className="text-center mb-2 fw-bold">Ingredientes:</p>
        <ul className="text-center list-unstyled">
          {ingredients && ingredients.length > 0 ? (
            ingredients.map((ingredient, index) => (
              <li key={index}>🍕 {ingredient}</li>
            ))
          ) : (
            <li>Sin ingredientes</li>
          )}
        </ul>
        <hr />
        <h4 className="text-center mb-3 fw-bold">Precio: ${formatNumber(price)}</h4>
        <div className="mt-auto d-flex justify-content-around gap-2">
          <Link to={`/pizza/${id}`} className="btn btn-outline-dark flex-fill">
            Ver más 👀
          </Link>
          <button 
            className="btn btn-dark flex-fill"
            onClick={handleAddToCart}
          >
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
