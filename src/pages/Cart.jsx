import { useState } from "react";
import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
import iphone from "../assets/iphone.jpg";
import redmi from "../assets/redmi.jpg";
import samsung from "../assets/samsung.jpg";
import "./Cart.css";
import Header from "../components/Header"

const initialItems = [
    { id: 1, name: "iPhone", category: "Electronics", price: 12499, originalPrice: 14999, image: iphone },
    { id: 2, name: "Samsung Galaxy", category: "Electronics", price: 12499, originalPrice: 14999, image: samsung },
    { id: 3, name: "Redmi", category: "Electronics", price: 12499, originalPrice: 14999, image: redmi },
];

const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

export default function Cart() {
    const [items, setItems] = useState(initialItems);
    const subtotal = items.reduce((total, item) => total + item.price, 0);
    const discount = items.reduce((total, item) => total + item.originalPrice - item.price, 0);

    const removeItem = (itemId) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== itemId));
    };

    return (
        <div className="cart-page">
            <Header />
            <main className="cart-container">
                <header className="cart-heading">
                    <p className="cart-eyebrow">YOUR SHOPPING BAG</p>
                    <h1>Shopping Cart</h1>
                    <p>{items.length} {items.length === 1 ? "item" : "items"} in your cart</p>
                </header>

                {items.length > 0 ? (
                    <div className="cart-layout">
                        <section className="cart-table-wrapper" aria-label="Cart items">
                            <table className="cart-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Product</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">Quantity</th>
                                        <th scope="col">Total</th>
                                        <th scope="col"><span className="cart-visually-hidden">Actions</span></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => (
                                        <tr className="cart-item-row" key={item.id}>
                                            <td>
                                                <div className="cart-product">
                                                    <div className="cart-product-image">
                                                        <img src={item.image} alt={item.name} />
                                                    </div>
                                                    <div className="cart-product-info">
                                                        <h2>{item.name}</h2>
                                                        <p>{item.category}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="cart-price">
                                                    <strong>{formatPrice(item.price)}</strong>
                                                    <span>{formatPrice(item.originalPrice)}</span>
                                                </div>
                                            </td>
                                            <td><span className="cart-quantity">1</span></td>
                                            <td className="cart-line-total">{formatPrice(item.price)}</td>
                                            <td>
                                                <button
                                                    type="button"
                                                    className="cart-remove"
                                                    aria-label={`Remove ${item.name} from cart`}
                                                    onClick={() => removeItem(item.id)}
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>

                        <aside className="cart-summary">
                            <h2>Order Summary</h2>
                            <div className="cart-summary-row">
                                <span>Subtotal ({items.length} {items.length === 1 ? "item" : "items"})</span>
                                <strong>{formatPrice(subtotal)}</strong>
                            </div>
                            <div className="cart-summary-row cart-discount-row">
                                <span>Discount</span>
                                <strong>-{formatPrice(discount)}</strong>
                            </div>
                            <div className="cart-summary-row">
                                <span>Shipping</span>
                                <strong className="cart-free-shipping">Free</strong>
                            </div>
                            <div className="cart-summary-total">
                                <span>Total Amount</span>
                                <strong>{formatPrice(subtotal - discount)}</strong>
                            </div>
                            <button type="button" className="cart-checkout">Proceed to Checkout</button>
                            <button type="button" className="cart-coupon">Apply Coupon</button>
                            <p className="cart-shipping-note">Shipping calculated at checkout.</p>
                        </aside>
                    </div>
                ) : (
                    <section className="cart-empty">
                        <h2>Your cart is empty</h2>
                        <p>Add a few items to your cart to get started.</p>
                    </section>
                )}
            </main>

            <Footer/>
        </div>

        
    );
}
