import { Link } from "react-router-dom";

export default function Footer(){
    return(
        <>
        <footer className="home-footer">
                <Link className="navbar-brand" to="/Home">
                    <span className="brand-mark">S</span>
                    <span>Shopkart</span>
                </Link>

                <p>Good Choices. Great Prices</p>
                <div className="footer-links">
                    <Link to="/Product">Products</Link>
                    <Link to="/Cart">Cart</Link>
                    <Link to="/Login">Login</Link>
                </div>
            </footer>
        </>
    )
}