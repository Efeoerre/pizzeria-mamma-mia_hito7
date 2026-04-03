import { createContext, useState, useContext } from 'react';

// Crear el contexto
const UserContext = createContext();

// Hook personalizado para usar el contexto
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser debe ser usado dentro de un UserProvider');
  }
  return context;
};

// Provider del contexto
export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(true); // Por defecto true (simulado)

  // Método para cerrar sesión
  const logout = () => {
    setToken(false);
  };

  // Método para iniciar sesión (opcional, útil para futuros hitos)
  const login = () => {
    setToken(true);
  };

  const value = {
    token,
    logout,
    login
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContext;
