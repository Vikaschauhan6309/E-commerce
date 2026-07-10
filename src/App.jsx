import React, { useState } from 'react'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import {Toaster} from 'react-hot-toast'
const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar cart={cart}/>


      <Routes>
       <Route path="/" element={<Landing />} />

        <Route
          path="/products"
          element={<Products cart={cart} setCart={setCart} />}
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart}/>}
        />

        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}

export default App