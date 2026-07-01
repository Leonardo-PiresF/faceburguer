import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/cart/CartDrawer';
import FloatingCartButton from './components/cart/FloatingCartButton';
import MobileBottomNav from './components/MobileBottomNav';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import PixPage from './pages/PixPage';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <CartDrawer />
        <FloatingCartButton />
        <MobileBottomNav />

        <Routes>
          <Route path="/"         element={<HomePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pix"      element={<PixPage />} />
          <Route path="*"         element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
