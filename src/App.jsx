import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'

import Header from './components/Header.jsx'
import NavBar from './components/NavBar.jsx'
import Home from './pages/Home.jsx'
import Product from './pages/Product.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Cart from './pages/Cart.jsx'
import ProductDetails from './pages/ProductDetails.jsx'

import './App.css'


function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Product" element={<Product/>} />
      <Route path="/Register" element={<Register/>}/>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/Cart" element={<Cart/>}/>
      <Route path="/products/:id" element={<ProductDetails />}/>
    </Routes>
      
    
  )
}

export default App
