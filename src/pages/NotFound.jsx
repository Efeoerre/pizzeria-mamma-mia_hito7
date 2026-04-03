import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container my-5">
      <div className="text-center py-5">
        <h1 style={{ fontSize: '8rem', fontWeight: 'bold' }}>404</h1>
        <h2 className="mb-4">¡opaaaa! Página no encontrada</h2>
        <p className="lead mb-4">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mb-4">
          <span style={{ fontSize: '5rem' }}>🍕❌</span>
        </div>
        <Link to="/" className="btn btn-primary btn-lg">
          🏠 Volver al Inicio
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
