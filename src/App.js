import { BrowserRouter, Routes, Route } from "react-router-dom";
import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar.js';
import Home from './pages/Home.js'
import Cart from './pages/Cart.js'
import Checkout from './pages/Checkout.js'
import Products from './pages/Products.js'
import ProductDetails from './pages/ProductDetails.js'
import Chatbot from './components/Chatbot.js'

function App() {
  return (
    <div>
      {/* <Navbar></Navbar>
      <Home></Home> */}
      <BrowserRouter>
        <Navbar />
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

        </Routes>
        <Chatbot />
      </BrowserRouter>

    </div>
  );
}

export default App;
