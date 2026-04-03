import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { logout } = useUser();
  const navigate = useNavigate();
  const userEmail = "usuario@example.com"; // Email estático por ahora

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container my-5">
      <div className="card">
        <div className="card-body text-center p-5">
          <h2 className="card-title mb-4">Perfil de Usuario</h2>
          
          <div className="mb-4">
            <i className="bi bi-person-circle" style={{ fontSize: '5rem' }}></i>
          </div>
          
          <p className="lead mb-4">
            <strong>Email:</strong> {userEmail}
          </p>
          
          <button 
            className="btn btn-danger btn-lg"
            onClick={handleLogout}
          >
            🔒 Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
