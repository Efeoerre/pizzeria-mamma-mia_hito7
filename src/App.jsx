import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { PizzaProvider } from './context/PizzaContext';
import { UserProvider, useUser } from './context/UserContext';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import Cart from './pages/cart/Cart';
import Pizza from './pages/pizza/Pizza';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import './App.css';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
  const { token } = useUser();
  return token ? children : <Navigate to="/login" />;
};

// Componente para rutas públicas (solo cuando NO está autenticado)
const PublicRoute = ({ children }) => {
  const { token } = useUser();
  return !token ? children : <Navigate to="/" />;
};

const AppRoutes = () => {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Rutas públicas - solo accesibles sin token */}
        <Route 
          path="/register" 
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          } 
        />
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          } 
        />
        
        {/* Ruta del carrito - siempre accesible */}
        <Route path="/cart" element={<Cart />} />
        
        {/* Ruta de pizza - siempre accesible */}
        <Route path="/pizza/:id" element={<Pizza />} />
        
        {/* Ruta protegida - solo accesible con token */}
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
        
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <PizzaProvider>
            <AppRoutes />
          </PizzaProvider>
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  );
};

export default App;
