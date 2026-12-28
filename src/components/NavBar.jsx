import {Link} from "react-router-dom";
import Product from '../pages/Product.jsx';
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';
import Cart from '../pages/Cart.jsx';
import Home from '../pages/Home.jsx';
import react from 'react';


export default function NavBar(){
    return (
        <nav aria-label="Primary navigation">
            <Link to="/">Home</Link>
            <Link to="/Product">Product</Link>
            <Link to="/Login">Login</Link>
            <Link to="/Register">Register</Link>
            <Link to="/Cart">Cart</Link>
        </nav>
    )
}