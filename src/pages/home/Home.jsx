import { usePizza } from '../../context/PizzaContext';
import Header from '../../components/header/Header';
import CardPizza from '../../components/cardpizza/CardPizza';

const Home = () => {
  const { pizzas, loading } = usePizza();

  return (
    <>
      <Header />
      <div className="container my-5">
        {loading ? (
          <div className="text-center">
            <p>Cargando pizzas...</p>
          </div>
        ) : (
          <div className="row g-4">
            {/* Validar que el array exista antes de iterarlo */}
            {pizzas && pizzas.length > 0 ? (
              pizzas.map((pizza) => (
                <div className="col-md-4" key={pizza.id}>
                  <CardPizza
                    pizza={pizza}
                  />
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <p>No hay pizzas disponibles</p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
